import { Request, Response } from 'express';
import { usersCheck } from '../users.service';

export function getUsers(req: Request, res: Response) {
  res.json({
    version: 'v2',
    ...usersCheck()
  });
}
