#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# Remotion Headless Rendering Environment Setup
# Works both via `bash scripts/remote-env-setup.sh` and when pasted directly
# into Project Settings -> Environment -> Setup script.
# ==============================================================================

echo "==> [Remotion Setup] Checking system toolchain & glibc..."
command -v git >/dev/null 2>&1 || { echo "ERROR: git is not installed." >&2; exit 1; }
command -v node >/dev/null 2>&1 || { echo "ERROR: node is not installed." >&2; exit 1; }
command -v npm >/dev/null 2>&1 || { echo "ERROR: npm is not installed." >&2; exit 1; }

echo "    git:   $(git --version)"
echo "    node:  $(node --version)"
echo "    npm:   $(npm --version)"
if command -v ldd >/dev/null 2>&1; then
  GLIBC_LINE="$(ldd --version | awk 'NR==1')"
  echo "    glibc: ${GLIBC_LINE}"
fi

# Locate repository root and remotion-studio/ directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [ -d "${SCRIPT_DIR}/../remotion-studio" ]; then
  REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
elif [ -d "${PWD}/remotion-studio" ]; then
  REPO_ROOT="${PWD}"
elif [ -d "/home/antigravity/Richard-Senpai/Remotion-Videos/remotion-studio" ]; then
  REPO_ROOT="/home/antigravity/Richard-Senpai/Remotion-Videos"
else
  FOUND_PKG="$(find "${HOME:-/home/antigravity}" -maxdepth 4 -path '*/remotion-studio/package.json' -print -quit 2>/dev/null || true)"
  if [ -n "${FOUND_PKG}" ]; then
    REPO_ROOT="$(cd "$(dirname "${FOUND_PKG}")/.." && pwd)"
  else
    echo "ERROR: Could not locate remotion-studio/ directory." >&2
    exit 1
  fi
fi
REMOTION_DIR="${REPO_ROOT}/remotion-studio"
echo "    repo:  ${REPO_ROOT}"

# Install Linux shared libraries required by Remotion's Chrome Headless Shell
# (Does NOT install system chromium via apt-get)
echo "==> [Remotion Setup] Ensuring Linux shared libraries for Chrome Headless Shell..."
if command -v apt-get >/dev/null 2>&1; then
  ASOUND_PKG="libasound2"
  if apt-cache show libasound2t64 >/dev/null 2>&1; then
    ASOUND_PKG="libasound2t64"
  fi

  CHROME_DEPS=(
    libnss3
    libdbus-1-3
    libatk1.0-0
    "${ASOUND_PKG}"
    libxrandr2
    libxkbcommon-dev
    libxfixes3
    libxcomposite1
    libxdamage1
    libgbm-dev
    libcups2
    libcairo2
    libpango-1.0-0
    libatk-bridge2.0-0
  )

  MISSING_PKGS=()
  for pkg in "${CHROME_DEPS[@]}"; do
    if ! dpkg -s "${pkg}" >/dev/null 2>&1 && ! dpkg -s "${pkg}t64" >/dev/null 2>&1; then
      MISSING_PKGS+=("${pkg}")
    fi
  done

  if [ "${#MISSING_PKGS[@]}" -eq 0 ]; then
    echo "    All Chrome Headless Shell shared libraries are already installed."
  else
    SUDO=""
    if [ "$(id -u)" -ne 0 ]; then
      if command -v sudo >/dev/null 2>&1 && sudo -n true 2>/dev/null; then
        SUDO="sudo"
      else
        echo "WARNING: Root/passwordless sudo unavailable. Missing packages: ${MISSING_PKGS[*]}" >&2
      fi
    fi

    if [ "$(id -u)" -eq 0 ] || [ -n "${SUDO}" ]; then
      ${SUDO} env DEBIAN_FRONTEND=noninteractive apt-get update -qq
      ${SUDO} env DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends "${CHROME_DEPS[@]}"
    fi
  fi
fi

# Install Node dependencies in remotion-studio/
echo "==> [Remotion Setup] Ensuring npm dependencies in ${REMOTION_DIR}..."
(
  cd "${REMOTION_DIR}"
  if [ -x node_modules/.bin/remotion ]; then
    echo "    node_modules already installed."
  elif [ -f package-lock.json ]; then
    npm ci --prefer-offline --no-audit --no-fund
  else
    npm install --no-audit --no-fund
  fi

  echo "==> [Remotion Setup] Provisioning Remotion Chrome Headless Shell..."
  npx remotion browser ensure

  echo "==> [Remotion Setup] Inspecting GPU / SwiftShader (swangle) renderer..."
  # Note: chrome-headless-shell omits the chrome://gpu WebUI page, so fall back
  # to querying WebGL debug renderer info directly if `remotion gpu` fails.
  if ! npx remotion gpu --gl=swangle 2>/dev/null; then
    node -e '
      const {getPageAndCleanupFn} = require("./node_modules/@remotion/renderer/dist/get-browser-instance");
      const {puppeteerEvaluateWithCatch} = require("./node_modules/@remotion/renderer/dist/puppeteer-evaluate");
      (async () => {
        const {page, cleanupPage} = await getPageAndCleanupFn({
          chromiumOptions: {gl: "swangle"},
          indent: false,
          logLevel: "warn",
          onBrowserDownload: () => () => undefined,
          chromeMode: "headless-shell",
          pageIndex: 0,
          onBrowserLog: null,
          onLog: null,
        });
        await page.goto({url: "about:blank", timeout: 5000});
        const {value} = await puppeteerEvaluateWithCatch({
          pageFunction: () => {
            const c = document.createElement("canvas");
            const gl = c.getContext("webgl2") || c.getContext("webgl");
            if (!gl) return {webgl: false};
            const dbg = gl.getExtension("WEBGL_debug_renderer_info");
            return {
              webgl: true,
              version: gl.getParameter(gl.VERSION),
              renderer: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
            };
          },
          frame: null,
          args: [],
          page,
          timeoutInMilliseconds: 5000,
        });
        console.log("    WebGL (--gl=swangle):", JSON.stringify(value));
        await cleanupPage();
        process.exit(0);
      })().catch((err) => {
        console.warn("    WebGL probe skipped:", err.message);
        process.exit(0);
      });
    '
  fi

  echo "==> [Remotion Setup] Verifying Remotion ffprobe..."
  npx remotion ffprobe -version | awk 'NR<=2'
)

echo "==> [Remotion Setup] Ready!"
