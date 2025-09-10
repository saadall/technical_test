import { defineConfig } from 'cypress';
import { writeFileSync, existsSync, mkdirSync } from 'fs';
import createBundler from '@bahmutov/cypress-esbuild-preprocessor';
import { addCucumberPreprocessorPlugin, afterRunHandler } from '@badeball/cypress-cucumber-preprocessor';
import createEsbuildPlugin from '@badeball/cypress-cucumber-preprocessor/esbuild';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import dotenvFlow from 'dotenv-flow';


dotenv.config();
const environment = process.env.ENV || 'prd';

export default defineConfig({
  e2e: {
    specPattern: '**/*.feature',
    supportFile: "cypress/support/e2e.ts" ,
    video: false,
    chromeWebSecurity: false,
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/92.0.4515.107 Safari/537.36',

    //userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
    async setupNodeEvents(
      on: Cypress.PluginEvents,
      config: Cypress.PluginConfigOptions
    ): Promise<Cypress.PluginConfigOptions> {
      const configFilePath = path.join(__dirname, '/cypress/config', `${environment}.json`);

      if (fs.existsSync(configFilePath)) {
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const envConfig = require(configFilePath);
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        config = { ...config, ...envConfig };
      }

      const result = dotenvFlow.config({
        path: path.resolve(__dirname, '.'),
        node_env: environment
      });
      if (result.error) {
        throw result.error;
      }
      config.env = {
        ...config.env,
        ...result.parsed,
      };

      await addCucumberPreprocessorPlugin(on, config);
      on(
        'file:preprocessor',
        createBundler({
          plugins: [createEsbuildPlugin(config)]
        })
      );
      on(
        "after:run",
        async (
          results:
            | CypressCommandLine.CypressRunResult
            | CypressCommandLine.CypressFailedRunResult
        ): Promise<void> => {
          if (results) {
            await afterRunHandler(config, results);
            const runDir = path.join(process.cwd(), '.run');

            if (!existsSync(runDir)) {
              mkdirSync(runDir, { recursive: true }); // recursive allows nested directories, just in case
            }

            writeFileSync(".run/results.json", JSON.stringify(results));
          }
        }
      );
      config.env.DEBUG = true;
      return config;
    },
    env: {
      omitFiltered: true,
      filterSpecs: true,
    },
  },
  defaultCommandTimeout: 12000,
  requestTimeout: 10000,
  viewportWidth: 1400,
  viewportHeight: 1000,
  pageLoadTimeout: 60000,
  experimentalInteractiveRunEvents: true,
  downloadsFolder: "./cypress/.run/downloads",
  fixturesFolder: "./cypress/fixtures",
  screenshotsFolder: "./cypress/.run/screenshots",
  videosFolder: "./cypress/.run/videos",

});
