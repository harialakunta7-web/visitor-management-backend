import prisma from "../../config/database";
import bcrypt from "bcrypt";
import { IndustryType } from "@prisma/client";
import { industryConfig } from "../../utils/industryConfig";

export const registerSystemService = async (payload: {
  admin: {
    name: string;
    email: string;
    phone?: string;
    password: string;
  };
  organization: {
    name: string;
    industryType: IndustryType;
    numberOfGates: number;
  };
}) => {
  const { admin, organization } = payload;

  const existingAdmin = await prisma.user.findUnique({
    where: { email: admin.email }
  });

  if (existingAdmin) {
    throw new Error("Admin email already exists");
  }

  const existingOrgByName = await prisma.organization.findFirst({
   where: { name: organization.name }
  });


  if (existingOrgByName) {
    throw new Error("Organization already exists");
  }

  const config = industryConfig[organization.industryType];

  const createdOrg = await prisma.organization.create({
    data: {
      name: organization.name,
      industryType: organization.industryType,
      departmentLabel: config.departmentLabel,
      approverTitle: config.approverTitle,
      approvalRequired: config.approvalRequired,
      numberOfGates: organization.numberOfGates
    }
  });

  const passwordHash = await bcrypt.hash(admin.password, 10);

  const createdAdmin = await prisma.user.create({
    data: {
      name: admin.name,
      email: admin.email,
      phone: admin.phone,
      passwordHash,
      role: "ADMIN",
      organizationId: createdOrg.id
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true
    }
  });

  return {
    organization: createdOrg,
    admin: createdAdmin
  };
};
