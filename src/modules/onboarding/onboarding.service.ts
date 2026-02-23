import prisma from "../../config/database";
import bcrypt from "bcrypt";
import { IndustryType } from "@prisma/client";
import { industryConfig } from "../../utils/industryConfig";

export const registerSystemService = async (payload: any) => {
  const { admin, organization } = payload;

  // Prevent multiple onboarding
  const existingOrg = await prisma.organization.findFirst();
  if (existingOrg) {
    throw new Error("System already initialized");
  }

  // Validate duplicate branch names inside request
  const branchNames = organization.branches.map((b: any) =>
    b.name.toLowerCase()
  );

  const uniqueBranchNames = new Set(branchNames);

  if (uniqueBranchNames.size !== branchNames.length) {
    throw new Error("Duplicate branch names in request");
  }

  // Get industry config
  const config = industryConfig[
    organization.industryType as IndustryType
  ];

  // Create Organization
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

  // Create Branches
  const createdBranches = [];

  for (const branch of organization.branches) {
    const createdBranch = await prisma.branch.create({
      data: {
        name: branch.name,
        address: branch.address,
        branchCode: branch.branchCode,
        organizationId: createdOrg.id
      }
    });

    createdBranches.push(createdBranch);
  }

  // Hash password
  const passwordHash = await bcrypt.hash(admin.password, 10);

  // Create Admin (no branchId)
  const createdAdmin = await prisma.user.create({
    data: {
      name: admin.name,
      email: admin.email,
      phone: admin.phone,
      passwordHash,
      role: "ADMIN",
      organizationId: createdOrg.id,
      branchId: null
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
    branches: createdBranches,
    admin: createdAdmin
  };
};
