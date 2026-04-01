import { prisma } from "../shared/lib/prisma";
import type { Role } from "../generated/prisma/client";

export const findRoleByName = async (name: string): Promise<Role | null> => {
  return prisma.role.findUnique({
    where: { name },
  });
};

export const findRoleById = async (id: number): Promise<Role | null> => {
  return prisma.role.findUnique({
    where: { id },
  });
};

export const findAllRoles = async (): Promise<Role[]> => {
  return prisma.role.findMany({
    orderBy: { createdAt: "asc" },
  });
};

export const createRole = async (name: string): Promise<Role> => {
  return prisma.role.create({
    data: { name },
  });
};

export const deleteRole = async (id: number): Promise<void> => {
  await prisma.role.delete({
    where: { id },
  });
};