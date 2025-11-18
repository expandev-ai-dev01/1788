import { Request, Response } from 'express';
import { errorResponse } from '@/utils';

export function notFoundMiddleware(req: Request, res: Response): void {
  const statusCode = 404;
  const message = `RouteNotFound: Cannot ${req.method} ${req.path}`;
  res.status(statusCode).json(errorResponse(message, statusCode));
}
