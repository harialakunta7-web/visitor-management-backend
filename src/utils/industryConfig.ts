import { IndustryType } from "@prisma/client";

export const industryConfig: Record<IndustryType, any> = {
  ENGINEERING_COLLEGE: {
    departmentLabel: "Department",
    approverTitle: "HOD",
    approvalRequired: true
  },
  MANUFACTURING_FACTORY: {
    departmentLabel: "Section / Unit",
    approverTitle: "Supervisor / Manager",
    approvalRequired: true
  },
  CORPORATE_OFFICE: {
    departmentLabel: "Department",
    approverTitle: "Manager",
    approvalRequired: false
  },
  CONSTRUCTION_SITE: {
    departmentLabel: "Zone",
    approverTitle: "Site Engineer",
    approvalRequired: true
  },
  HOSPITAL_HEALTHCARE: {
    departmentLabel: "Ward / Unit",
    approverTitle: "Duty Doctor / Admin",
    approvalRequired: true
  }
};
