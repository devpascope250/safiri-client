
interface Warehouse {
  id: number;
  name: string;
  address: string;
  city: string;
  contactPhone: string;
  latitude: number;
  longitude: number;
  isActive: boolean;
  geofence?: {
    id: number;
    latitude: number;
    longitude: number;
    radius: number;
  };
  partner?: {
    id: number;
    name: string;
    contactEmail: string;
    contactPhone: string;
  };
}

type WarehouseForm = Omit<Warehouse, 'id'| 'geofence' | 'partner'>
