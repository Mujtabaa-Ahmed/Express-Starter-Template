import { prisma } from "../shared/lib/prisma";
import type { RefreshToken } from "../generated/prisma/client";

export const saveRefreshToken = async (data: {
  token: string;
  userId: string;
  expiresAt: Date;
}): Promise<RefreshToken> => {
  return prisma.refreshToken.create({
    data,
  });
};

export const findRefreshToken = async (token: string): Promise<RefreshToken | null> => {
  return prisma.refreshToken.findUnique({
    where: { token },
  });
};

export const deleteRefreshToken = async (token: string): Promise<void> => {
  await prisma.refreshToken.delete({
    where: { token },
  });
};

export const deleteAllUserRefreshTokens = async (userId: string): Promise<void> => {
  await prisma.refreshToken.deleteMany({
    where: { userId },
  });
};

export const deleteExpiredRefreshTokens = async (): Promise<void> => {
  await prisma.refreshToken.deleteMany({
    where: {
      expiresAt: {
        lt: new Date(),
      },
    },
  });
};