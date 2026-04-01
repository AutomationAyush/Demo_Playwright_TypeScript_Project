import { test } from '../../fixtures/test-fixtures';

test.describe('Auth API Smoke', () => {
  test('login page endpoint is reachable', async ({ authApi }) => {
    await authApi.assertLoginPageIsReachable();
  });
});
