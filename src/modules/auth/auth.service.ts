import prisma from "../../config/database";
import bcrypt from "bcrypt";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken
} from "../../utils/jwt";

/**
 * LOGIN
 */
export const loginService = async (payload: {
  email: string;
  password: string;
}) => {

  const user = await prisma.user.findUnique({
    where: { email: payload.email }
  });

  if (!user) {
    throw new Error("Invalid credentials");
  }

  if (!user.isActive) {
    throw new Error("User is deactivated");
  }

  const isPasswordValid = await bcrypt.compare(
    payload.password,
    user.passwordHash
  );

  if (!isPasswordValid) {
    throw new Error("Invalid credentials");
  }

  const accessToken = generateAccessToken({
    userId: user.id,
    organizationId: user.organizationId,
    role: user.role
  });

  const refreshToken = generateRefreshToken({
    userId: user.id
  });

  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      organizationId: user.organizationId,
      branchId: user.branchId
    }
  };
};

/**
 * REFRESH TOKEN
 */
export const refreshTokenService = async (payload: {
  refreshToken: string;
}) => {
  const decoded = verifyRefreshToken(payload.refreshToken);

  const user = await prisma.user.findUnique({
    where: { id: decoded.userId }
  });

  if (!user || !user.isActive) {
    throw new Error("Invalid refresh token");
  }

  const newAccessToken = generateAccessToken({
    userId: user.id,
    role: user.role,
    organizationId: user.organizationId
  });

  return {
    accessToken: newAccessToken
  };
};
