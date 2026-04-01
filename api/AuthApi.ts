import { type APIRequestContext, expect } from '@playwright/test';
import { BaseApi } from './BaseApi';

export class AuthApi extends BaseApi {
  constructor(request: APIRequestContext) {
    super(request);
  }

  async getLoginPage() {
    return this.get('/practice-test-login/');
  }

  async assertLoginPageIsReachable(): Promise<void> {
    const response = await this.getLoginPage();
    expect(response.ok()).toBeTruthy();
    const body = await response.text();
    expect(body).toContain('Test login');
  }

  async submitLogin(username: string, password: string) {
    return this.postForm('/practice-test-login/', {
      username,
      password,
      submit: 'Submit'
    });
  }
}
