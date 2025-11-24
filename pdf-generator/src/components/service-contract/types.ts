export interface PaymentMilestone {
  description: string;
  percentage: string;
}

export interface ContractFormData {
  // Company Information
  companyName: string;
  companyRegistration: string;
  companyAddress: string;
  companyLocation: string;
  companyEmail: string;
  companyPhone: string;
  companyWebsite: string;

  // Director/Owner Information
  directorName: string;
  directorPosition: string;

  // Client Information
  clientName: string;
  clientContactPerson: string;
  clientAddress: string;
  clientEmail: string;

  // Project Information
  projectName: string;
  projectDescription: string;

  // Deliverables
  deliverables: string[];

  // Pricing & Payment
  totalCost: string;
  vatPercentage: string;
  includeVat: boolean;
  paymentSchedule: PaymentMilestone[];

  // Terms & Conditions
  warrantyPeriod: string;
  maintenanceTerms: string;
  additionalNotes: string;
  includeAMC: boolean;
}
