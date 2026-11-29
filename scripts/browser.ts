import { chromium } from "playwright";

/**
 * Starts the Chromium that `bunx playwright install chromium` downloads.
 * Where Playwright has no build for the system, set CHROME_PATH to an installed Chrome instead.
 */
export const launch = () => chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
