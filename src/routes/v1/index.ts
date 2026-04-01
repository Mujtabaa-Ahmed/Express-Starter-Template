import { Router } from "express";
import authRouter from "../../modules/auth/v1/auth.routes";
import usersRouter from "../../modules/users/v1/users.routes";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    name: "Express Starter",
    version: "v1",
    status: "ok",
  });
});

router.use("/auth", authRouter);
router.use("/users", usersRouter);

export default router;