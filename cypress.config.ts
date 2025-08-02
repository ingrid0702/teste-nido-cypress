import { defineConfig } from "cypress";
import createBundler from "@bahmutov/cypress-esbuild-preprocessor";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import { createEsbuildPlugin } from "@badeball/cypress-cucumber-preprocessor/esbuild";

export default defineConfig({
  viewportWidth: 1366,
  viewportHeight: 768,
  defaultCommandTimeout: 10000,
  requestTimeout: 10000,
  responseTimeout: 10000,
  pageLoadTimeout: 60000,
  video: true,
  screenshotOnRunFailure: true,
  trashAssetsBeforeRuns: true,
  
  e2e: {
    baseUrl: "https://magento.softwaretestingboard.com",
    specPattern: "**/*.feature",
    supportFile: "cypress/support/e2e.js",
    async setupNodeEvents(
      on: Cypress.PluginEvents,
      config: Cypress.PluginConfigOptions
    ): Promise<Cypress.PluginConfigOptions> {
      // This is required for the preprocessor to be able to generate JSON reports after each run, and more,
      await addCucumberPreprocessorPlugin(on, config);

      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      // Make sure to return the config object as it might have been modified by the plugin.
      return config;
    },
  },

  // Configurações para diferentes ambientes
  env: {
    // Variáveis de ambiente
    baseUrl: "https://magento.softwaretestingboard.com",
    apiUrl: "https://magento.softwaretestingboard.com/rest/V1",
    // Timeouts customizados
    shortTimeout: 5000,
    mediumTimeout: 10000,
    longTimeout: 30000,
  },

  // Configurações de retry
  retries: {
    runMode: 2,
    openMode: 0,
  },
});