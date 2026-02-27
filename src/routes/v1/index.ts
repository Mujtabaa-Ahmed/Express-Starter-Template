import { Router } from 'express';
import usersRoute from '../../modules/users/v1/users.routes';
import { asyncHandler } from '../../shared/utiles/asyncHandler';

const router = Router();

router.use('/users', asyncHandler(usersRoute));

router.get('/', (req, res) => {
  res.json({
    name: 'Express Starter',
    version: 'v1',
    status: 'ok'
  });
});

export default router;
