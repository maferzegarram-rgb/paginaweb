import {Config} from '@remotion/cli/config';
import fs from 'node:fs';

Config.setEntryPoint('./src/index.ts');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);

// In the cloud container Remotion cannot download its own browser; use the
// preinstalled headless shell when it exists. On Windows this path does not
// exist and Remotion downloads chrome-headless-shell itself on first render.
const LOCAL_SHELL = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
if (fs.existsSync(LOCAL_SHELL)) {
  Config.setBrowserExecutable(LOCAL_SHELL);
}
