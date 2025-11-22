import { test as base, expect } from '@playwright/test';

type TestFixtures = {
  exampleData: string;
};

const test = base.extend<TestFixtures>({
  exampleData: async ({}, use) => {
    // Setup: Initialize shared data
    const data = 'This is example data';
    await use(data);
    // Teardown: Clean up if necessary
  },
});

export { test, expect };