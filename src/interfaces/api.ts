export interface ApiResponse<T> {
  success: true;
  message: string;
  data: T;
  statusCode: number;
}

export interface ApiError<T = unknown> {
  success: false;
  message: string;
  statusCode: number;
  errors: T[];
}