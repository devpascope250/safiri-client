interface Vehicle {
    id: string;
    partnerId: string,
    name: string;
    licensePlate: string;
    vehicleType: VehicleType;
    make: string;
    model: string;
    year: number;
    color: string;
    capacity: number;
    status: VehicleStatus;
    isActive: boolean;
    assignedVehicleId?: string;
    addedById: string;
    createdAt: Date;
    updatedAt: Date;
    drivers?: Driver[];
}

interface vehicleForm {
    name: string;
    licensePlate: string;
    vehicleType: VehicleType;
    make: string;
    model: string;
    year: number;
    color?: string;
    capacity: number;
    status: VehicleStatus;
    isActive: boolean;
}

type VehicleType = 'BIKE' | 'MOTORBIKE' | 'CAR' | 'TRUCK' | 'VAN' | 'OTHER';
type VehicleStatus = 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE' | 'OUT_OF_SERVICE';