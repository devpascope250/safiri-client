// id             String      @id @default(uuid())
//   partner        Partner     @relation(fields: [partnerId], references: [id])
//   partnerId      String
//   user           User        @relation("DriverUser", fields: [userId], references: [id])
//   userId         String      @unique
//   licenseNumber  String?
//   licenseExpiry  DateTime?
//   status         DriverStatus @default(AVAILABLE)
//   isActive       Boolean     @default(true)
//   addedBy        User        @relation("DriverCreator", fields: [addedById], references: [id])
//   addedById      String
//   createdAt      DateTime    @default(now())
//   updatedAt      DateTime    @updatedAt

interface Driver extends Omit<Partner, 'isActive' | 'id' | 'status'> {
    id: string;
    partnerId: string;
    userId: string;
    licenseNumber: string;
    licenseExpiry: Date;
    status: DriverStatus;
    isActive: boolean;
    vehicles?: Vehicle[];
    addedById: string;
    createdAt: Date;
    updatedAt: Date;
}
interface DriverForm {
    id?: string;
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
    profilePicture: string;
    licenseNumber: string;
    licenseExpiry: Date;
    status: DriverStatus;
    isActive: boolean;
    vehicleId?: string;
}

type DriverStatus = 'AVAILABLE' | 'ON_DELIVERY' | 'ON_LEAVE' | 'SUSPENDED';