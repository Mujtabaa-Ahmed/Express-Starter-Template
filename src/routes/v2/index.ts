import { Router } from 'express';
import usersRouter from "../../modules/users/v2/users.routes";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    name: "Express Starter",
    version: "v2",
    status: "ok",
  });
});

router.use("/users", usersRouter);

export default router;