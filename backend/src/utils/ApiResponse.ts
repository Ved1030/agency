import { ApiResponseType } from '../types/index';

export class ApiResponse {
  static success<T>(
    message: string,
    data?: T,
    meta?: ApiResponseType<T>['meta']
  ): ApiResponseType<T> {
    return { success: true, message, data, meta };
  }

  static error(message: string, errors?: unknown[]): ApiResponseType {
    return { success: false, message, errors };
  }
}
