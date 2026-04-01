import { type APIRequestContext, type APIResponse } from '@playwright/test';

export class BaseApi {
  protected readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  protected get(path: string): Promise<APIResponse> {
    return this.request.get(path);
  }

  protected postForm(path: string, form: Record<string, string>): Promise<APIResponse> {
    return this.request.post(path, {
      form
    });
  }
}
