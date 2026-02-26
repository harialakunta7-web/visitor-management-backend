import prisma from "../../config/database";
import bcrypt from "bcrypt";
import { IndustryType } from "@prisma/client";
import { industryConfig } from "../../utils/industryConfig";

export const registerSystemService = async (payload: any) => {
  const { admin, organization } = payload;

  // 🔥 Check admin email globally unique
  const existingAdmin = await prisma.user.findUnique({
    where: { email: admin.email }
  });

  if (existingAdmin) {
    throw new Error("Admin email already exists");
  }

  // 🔥 Validate duplicate branch names inside request
  const branchNames = organization.branches.map((b: any) =>
    b.name.toLowerCase()
  );

  const uniqueBranchNames = new Set(branchNames);

  if (uniqueBranchNames.size !== branchNames.length) {
    throw new Error("Duplicate branch names in request");
  }

  // Get industry config
  const config =
    industryConfig[organization.industryType as IndustryType];

  return prisma.$transaction(async (tx) => {
    // 1️⃣ Create Organization
    const createdOrg = await tx.organization.create({
      data: {
        name: organization.name,
        industryType: organization.industryType,
        departmentLabel: config.departmentLabel,
        approverTitle: config.approverTitle,
        approvalRequired: config.approvalRequired,
        numberOfGates: organization.numberOfGates
      }
    });

    // 2️⃣ Create Branches
    const createdBranches = [];

    for (const branch of organization.branches) {
      const createdBranch = await tx.branch.create({
        data: {
          name: branch.name,
          address: branch.address,
          branchCode: branch.branchCode,
          organizationId: createdOrg.id
        }
      });

      createdBranches.push(createdBranch);
    }

    // 3️⃣ Hash password (use 12 rounds for production)
    const passwordHash = await bcrypt.hash(admin.password, 12);

    // 4️⃣ Create Admin
    const createdAdmin = await tx.user.create({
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
  });
};