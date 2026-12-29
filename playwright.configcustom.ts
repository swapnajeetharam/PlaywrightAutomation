// @ts-check
import { defineConfig, devices, webkit } from '@playwright/test';
import { TIMEOUT } from 'node:dns';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
//const config=({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  timeout:50000,
 //reporter: [ ['list', { printSteps: true }]],
  expect:{
  timeout:50000,
  }, 
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  projects : [
    {
      name: "safari",
      use: {
      browserName: 'webkit',
      headless : false,
      screenshot : 'off',
      trace : 'off' ,
      //...devices['iPhone 11 Pro Max'],   
      }
    },
    {
      name: "chrome",
      use: {
      browserName: 'chromium',
      headless : true,
      screenshot : 'on',
      trace : 'on' ,   
      }
    }
  ]  
});

