import { Request, Response } from "express";
import { asyncHandler } from "../../../shared/utils/asyncHandler";
import {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
} from "../auth.service";

export const register = asyncHandler(async (req: Request, res: Response) => {
  const tokens = await registerUser(req.body);

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: tokens,
  });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const tokens = await loginUser(req.body);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: tokens,
  });
});

export const refresh = asyncHandler(async (req: Request, res: Response) => {
  const { refreshToken } = req.body;

  const result = await refreshAccessToken(refreshToken);

  res.status(200).json({
    success: true,
    message: "Access token refreshed",
    data: result,
  });
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  const { refreshToken } = req.body;

  await logoutUser(refreshToken);

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
    data: null,
  });
});

export const me = asyncHandler(async (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Authenticated user fetched",
    data: req.user,
  });
});