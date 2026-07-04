import type { ErrorRequestHandler, NextFunction, Request, Response } from 'express';
import { AppError } from '../utils/appError.js';

export const errorHandler: ErrorRequestHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      errors: err.errors ?? null,
    });
    return;
  }

  console.error('Unhandled error', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    errors: null,
  });
};
