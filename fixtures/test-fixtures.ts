import { test as base, expect } from '@playwright/test';
import { AuthApi } from '../api/AuthApi';
import { LoginPage } from '../pages/LoginPage';

type Credentials = {
  username: string;
  password: string;
};

type TestFixtures = {
  credentials: Credentials;
  loginPage: LoginPage;
  authApi: AuthApi;
};

export const test = base.extend<TestFixtures>({
  credentials: async ({}, use) => {
    await use({
      username: process.env.PTA_USERNAME ?? 'student',
      password: process.env.PTA_PASSWORD ?? 'Password123'
    });
  },

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  authApi: async ({ request }, use) => {
    const authApi = new AuthApi(request);
    await use(authApi);
  }
});

export { expect };
