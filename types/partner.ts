interface Partner {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  profilePicture?: string; // Optional, can be undefined
  userType: userType
  name: string;
  contactEmail: string;
  contactPhone: string;
  tinNumber: string;
  logoUrl?: string; // Optional, can be undefined
  status: userStatus;
}
interface PartnerStaff {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  warehouseId: string;
  profilePicture?: string; // Optional, can be undefined
  warehouse_name: string;
  warehouse_address: string;
  role: staffRoles;
}

type PartnerForm = Omit<Partner, 'id'>;
interface PartnerStaffForm {
  id?: number;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  profilePicture?: string; // Optional, can be undefined
  partnerId: string;
  warehouseId: string;
  role: staffRoles;
  isActive?: boolean;
}

type userStatus = 'ACTIVE' | 'PENDING' | 'SUSPENDED' | 'ARCHIVED';

type userType = 'CLIENT' | 'PARTNER_ADMIN' | 'PARTNER_STAFF' | 'CARRIER' | 'ADMIN';

type staffRoles =  'MANAGER' | 'OPERATOR' | 'INVENTORY_CLERK' | 'DISPATCHER';