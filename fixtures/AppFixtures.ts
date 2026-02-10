import { test as base, expect } from "@playwright/test";
import { Application } from "../app/Application";

type AppFixtures = { app: Application };

export const test = base.extend<AppFixtures>({
  app: async ({ page }, use) => {
    await use(new Application(page));
  },
});

export { expect };