import { prisma } from "../shared/lib/prisma";
import { User } from "../generated/prisma/client";

export const findUserByEmail = async (email: string): Promise<User | null> => {
  return prisma.user.findUnique({
    where: { email },
  });
};

export const findUserById = async (id: string): Promise<User | null> => {
  return prisma.user.findUnique({
    where: { id },
  });
};

export const createUser = async (data: {
  name: string;
  email: string;
  passwordHash: string;
  roleId: number;
}): Promise<User> => {
  return prisma.user.create({
    data,
  });
};

export const countUsers = async (): Promise<number> => {
  return prisma.user.count();
};

export const deleteUser = async (id: string): Promise<void> => {
  await prisma.user.delete({
    where: { id },
  });
};

export const findAllUsers = async (): Promise<User[]> => {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      roleId: true,
      createdAt: true,
      updatedAt: true,
      passwordHash: false,
    },
  });
};