import express from 'express';
import apiRoutes from './routes';
import { errorHandler } from './shared/middlewares/error.middleware';
import { NotFoundError } from './shared/errors/httpErrors';


const app = express();

app.use(express.json());
app.use('/api', apiRoutes);

app.use((req, res, next) => {
  next(new NotFoundError(`Route ${req.originalUrl} not found`));
});

app.use(errorHandler);

export default app;
