import { IndustryType } from "@prisma/client";

export const industryConfig: Record<IndustryType, any> = {
  ENGINEERING_COLLEGE: {
    departmentLabel: "Department",
    approverTitle: "HOD/Faculty",
    approvalRequired: true
  },
  MANUFACTURING_FACTORY: {
    departmentLabel: "Section / Unit",
    approverTitle: "Supervisor / Manager",
    approvalRequired: true
  },
  CORPORATE_OFFICE: {
    departmentLabel: "Department",
    approverTitle: "Manager/Team Lead",
    approvalRequired: false
  },
  CONSTRUCTION_SITE: {
    departmentLabel: "Zone/Block",
    approverTitle: "Site Manager/ Engineer",
    approvalRequired: true
  },
  HOSPITAL_HEALTHCARE: {
    departmentLabel: "Department/wing",
    approverTitle: "Department Head",
    approvalRequired: true
  }
};
