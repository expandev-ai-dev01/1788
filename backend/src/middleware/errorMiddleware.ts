import { Request, Response, NextFunction } from 'express';
import { errorResponse } from '@/utils';
import { config } from '@/config';

export function errorMiddleware(
  err: Error,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction
): void {
  console.error(err.stack);

  const statusCode = 500;
  const message = 'InternalServerError';
  const details = config.env === 'development' ? err.stack : undefined;

  res.status(statusCode).json(errorResponse(message, statusCode, details));
}
