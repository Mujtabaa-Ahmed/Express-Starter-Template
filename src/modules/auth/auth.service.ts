import bcrypt from "bcryptjs";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../../shared/utils/jwt.utils";
import { RegisterDTO, LoginDTO, AuthTokens } from "./auth.type";
import { BadRequestError, UnauthorizedError } from "../../shared/errors/httpErrors";
import { findUserByEmail, findUserById, createUser, countUsers } from "../../repositories/user.repository";
import { findRoleByName, findRoleById, createRole } from "../../repositories/role.repository";
import { saveRefreshToken, findRefreshToken, deleteRefreshToken } from "../../repositories/refreshToken.repository";

// ============================================
// HELPERS
// ============================================

const REFRESH_TOKEN_EXPIRY_DAYS = 7;

const getRefreshTokenExpiry = (): Date => {
  const date = new Date();
  date.setDate(date.getDate() + REFRESH_TOKEN_EXPIRY_DAYS);
  return date;
};

const generateTokens = async (payload: {
  userId: string;
  email: string;
  role: string;
}, userId: string): Promise<AuthTokens> => {
  const accessToken = signAccessToken({
    userId: payload.userId,
    email: payload.email,
    role: payload.role,
  });

  const refreshToken = signRefreshToken({
    userId: payload.userId,
    email: payload.email,
    role: payload.role,
  });

  await saveRefreshToken({
    token: refreshToken,
    userId,
    expiresAt: getRefreshTokenExpiry(),
  });

  return { accessToken, refreshToken };
};

// ============================================
// AUTH SERVICES
// ============================================

export const registerUser = async (dto: RegisterDTO): Promise<AuthTokens> => {
  // check duplicate email
  const existingUser = await findUserByEmail(dto.email);
  if (existingUser) {
    throw new BadRequestError("Email is already registered");
  }

  // first user becomes admin automatically
  const userCount = await countUsers();
  let roleId: number;

  if (userCount === 0) {
    // first user — auto create admin role if not exists
    let adminRole = await findRoleByName("admin");
    if (!adminRole) {
      adminRole = await createRole("admin");
    }
    roleId = adminRole.id;
  } else {
    // subsequent users — roleId must be provided
    if (!dto.roleId) {
      throw new BadRequestError("roleId is required");
    }

    const role = await findRoleById(dto.roleId);
    if (!role) {
      throw new BadRequestError("Invalid roleId — role does not exist");
    }

    roleId = role.id;
  }

  const passwordHash = await bcrypt.hash(dto.password, 12);

  const newUser = await createUser({
    name: dto.name,
    email: dto.email,
    passwordHash,
    roleId,
  });

  const role = await findRoleById(roleId);

  return generateTokens({
    userId: newUser.id,
    email: newUser.email,
    role: role!.name,
  }, newUser.id);
};

export const loginUser = async (dto: LoginDTO): Promise<AuthTokens> => {
  const user = await findUserByEmail(dto.email);
  if (!user) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);
  if (!isPasswordValid) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const role = await findRoleById(user.roleId);

  return generateTokens({
    userId: user.id,
    email: user.email,
    role: role!.name,
  }, user.id);
};

export const refreshAccessToken = async (token: string): Promise<{ accessToken: string }> => {
  const storedToken = await findRefreshToken(token);
  if (!storedToken) {
    throw new UnauthorizedError("Invalid refresh token");
  }

  // check if token is expired in DB
  if (storedToken.expiresAt < new Date()) {
    await deleteRefreshToken(token);
    throw new UnauthorizedError("Refresh token has expired, please login again");
  }

  const payload = verifyRefreshToken(token);

  const user = await findUserById(payload.userId);
  if (!user) {
    throw new UnauthorizedError("User no longer exists");
  }

  const role = await findRoleById(user.roleId);

  const newAccessToken = signAccessToken({
    userId: user.id,
    email: user.email,
    role: role!.name,
  });

  return { accessToken: newAccessToken };
};

export const logoutUser = async (token: string): Promise<void> => {
  const storedToken = await findRefreshToken(token);
  if (!storedToken) {
    throw new UnauthorizedError("Invalid refresh token");
  }

  await deleteRefreshToken(token);
};