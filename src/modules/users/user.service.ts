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
export const updateUserService = async (
  userId: string,
  organizationId: string,
  payload: any
) => {
  const existingUser = await prisma.user.findFirst({
    where: {
      id: userId,
      organizationId
    }
  });

  if (!existingUser) {
    throw new Error("User not found");
  }

  if (existingUser.role === "ADMIN") {
    throw new Error("Cannot update ADMIN user");
  }

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: payload,
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      role: true,
      isActive: true
    }
  });

  return updatedUser;
};
export const deactivateUserService = async (
  userId: string,
  organizationId: string
) => {
  const existingUser = await prisma.user.findFirst({
    where: {
      id: userId,
      organizationId
    }
  });

  if (!existingUser) {
    throw new Error("User not found");
  }

  if (existingUser.role === "ADMIN") {
    throw new Error("Cannot deactivate ADMIN");
  }

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: { isActive: false },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isActive: true
    }
  });

  return updatedUser;
};
