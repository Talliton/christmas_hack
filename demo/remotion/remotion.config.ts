import { Config } from '@remotion/cli/config';
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
// Points at Playwright's headless shell because the Remotion browser download
// failed on this machine. On a normal setup, delete this line and run
// `npx remotion browser ensure` instead.
Config.setBrowserExecutable('/Users/paulgurcel/Library/Caches/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-mac-arm64/chrome-headless-shell');
