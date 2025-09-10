interface PaymentProvider {
  id: number;
  name: string;
  logo?: string;
  serviceCharge?: number;
  providerCharge?: number;
  paymentApi?: string;
  paymentMethod: PaymentMethod
  isActive: boolean;
  systemStatus: SystemPaymentStatus;
  createdAt: Date;
  updatedAt: Date;
}


interface UserPaymentInformation {
  id: number;
  userId: string;
  paymentProviderId: number;
  serviceCharge?: number;
  account?: string;
  password: number;
  oldBalance?: number;
  balance: number;
  status: UserPaymentInformationStatus;
  createdAt: Date;
  updatedAt: Date;
  paymentProvider: PaymentProvider;
}

interface Transaction {
  id: number;
  transactionId: string;
  userPaymentInformationId: number;
  userId?: string;
  account?: string;
  service?: string;
  amount: number;
  serviceCharges?: number;
  providerCharges?: number;
  balance?: number;
  transactionType: TransactionType;
  referenceId?: string;
  paymentStatus: PaymentStatus;
  currency?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface SystemPaymentSettings {
  id: number;
  settingKey: string;
  settingValue: string;
  description?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}


// Types based on your Prisma model
// type PaymentStatus = "PENDING" | "SUCCESS" | "FAILED";
type TransactionType = "REQUEST_PAYMENT" | "WITHDRAW" | "TRANSFER";
type UserPaymentInformationStatus = "ACTIVE" | "INACTIVE" | "BLOCKED";
type SystemPaymentStatus = "ACTIVE" | "MAINTENANCE" | "DISABLED";
