import { Router } from 'express';
import usersRoute from '../../modules/users/v2/users.routes';

const router = Router();

router.use('/users', usersRoute);

router.get('/', (req, res) => {
  res.json({
    name: 'Express Starter',
    version: 'v2',
    status: 'ok'
  });
});

export default router;
