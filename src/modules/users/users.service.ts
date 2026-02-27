import { AppError } from '../../shared/errors/AppError';


export function usersCheck() {
  return {
    uptime: process.uptime(),
    timestamp: Date.now()
  };
}
