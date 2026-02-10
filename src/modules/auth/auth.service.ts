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

  if (!user || !user.isActive) {
    throw new Error("Invalid email or password");
  }

  const isValidPassword = await bcrypt.compare(
    payload.password,
    user.passwordHash
  );

  if (!isValidPassword) {
    throw new Error("Invalid email or password");
  }

  const accessToken = generateAccessToken({
    userId: user.id,
    role: user.role,
    organizationId: user.organizationId
  });

  const refreshToken = generateRefreshToken({
    userId: user.id
  });

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    },
    tokens: {
      accessToken,
      refreshToken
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
