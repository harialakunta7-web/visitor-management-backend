import prisma from "../../config/database";
import bcrypt from "bcrypt";
import { UserRole } from "@prisma/client";

export const createUserService = async (
  payload: {
    name: string;
    email: string;
    phone?: string;
    role: UserRole;
  },
  organizationId: string
) => {
  const existing = await prisma.user.findUnique({
    where: { email: payload.email }
  });

  if (existing) {
    throw new Error("User already exists");
  }

  const passwordHash = await bcrypt.hash("User@123", 10);

  return prisma.user.create({
    data: {
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      role: payload.role,
      passwordHash,
      organizationId
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true
    }
  });
};

export const listUsersService = async (organizationId: string) => {
  return prisma.user.findMany({
    where: { organizationId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true
    },
    orderBy: { createdAt: "desc" }
  });
};
