import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  // ✅ Our own controlled errors
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  // ✅ All other errors — log and return err.name as message
  console.error('UNHANDLED ERROR:', err);

  return res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
}