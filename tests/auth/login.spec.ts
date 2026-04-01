import { expect, test } from '../../fixtures/test-fixtures';

test.describe('Practice Test Automation Login', () => {
  test('valid user can log in successfully', async ({ page, loginPage, credentials }) => {
    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);

    await expect(page).toHaveURL(/.*logged-in-successfully\/?$/);
    await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
  });

  test('shows error for invalid username', async ({ page, loginPage, credentials }) => {
    await loginPage.goto();
    await loginPage.login('wrong_user', credentials.password);

    await expect(page).toHaveURL(/.*practice-test-login\/?$/);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Your username is invalid!');
  });

  test('shows error for invalid password', async ({ page, loginPage, credentials }) => {
    await loginPage.goto();
    await loginPage.login(credentials.username, 'wrong_password');

    await expect(page).toHaveURL(/.*practice-test-login\/?$/);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Your password is invalid!');
  });
});
