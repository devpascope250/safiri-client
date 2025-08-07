
export const orderStatus = [
    {
        value: 'PENDING',
        label: 'Pending'
    },
    {
        value: 'PROCESSING',
        label: 'Processing'
    },
    {
        value: 'READY_FOR_DISPATCH',
        label: 'Ready for dispatch'
    },
    {
        value: 'DISPATCHED',
        label: 'Dispatched'
    },
    {
        value: 'IN_TRANSIT',
        label: 'In transit'
    },
    {
        value: 'AT_WAREHOUSE',
        label: 'At warehouse'
    },
    {
        value: 'OUT_FOR_DELIVERY',
        label: 'Out for delivery'
    },
    {
        value: 'DELIVERED',
        label: 'Delivered'
    },
    {
        value: 'CANCELLED',
        label: 'Cancelled'
    },
    {
        value: 'RETURNED',
        label: 'Returned'
    }
];


export const deliveryTypes = [
    { 
        value: "WAREHOUSE_PICKUP", 
        label: "Warehouse Pickup" 
    },
    { 
        value: "DOOR_TO_DOOR", 
        label: "Door to Door" },
    { 
        value: "CURBSIDE_PICKUP", 
        label: "Curbside Pickup" 
    },
];

export const userTypes = [
    {
        value: 'CLIENT',
        label: 'Client'
    },
    {
        value: 'PARTNER_ADMIN',
        label: 'Partner Admin'
    },
    {
        value: 'PARTNER_STAFF',
        label: 'Partner Staff'
    },
    {
        value: 'CARRIER',
        label: 'Carrier'
    }
];

// forn user status


export const userStatuses = [
    {
        value: 'ACTIVE',
        label: 'Active'
    },
    {
        value: 'PENDING',
        label: 'Pending'
    },
    {
        value: 'SUSPENDED',
        label: 'Suspended'
    },
    {
        value: 'ARCHIVED',
        label: 'Archived'
    }
];

export const staffRoleArr = [
    {
        value: 'MANAGER',
        label: 'Manager'
    },
    {
        value: 'OPERATOR',
        label: 'Operator'
    },
    {
        value: 'INVENTORY_CLERK',
        label: 'Inventory Clerk'
    },
    {
        value: 'DISPATCHER',
        label: 'Dispatcher'
    }
];

export const useUserRoles = {
    CLIENT: 'CLIENT',
    PARTNER_ADMIN: 'PARTNER_ADMIN',
    PARTNER_STAFF: 'PARTNER_STAFF',
    CARRIER: 'CARRIER'
}

export const vehicleStatuses = [
    {
        value: 'AVAILABLE',
        label: 'Available'
    },
    {
        value: 'IN_USE',
        label: 'In Use'
    },
    {
        value: 'MAINTENANCE',
        label: 'Maintenance'
    },
    {
        value: 'OUT_OF_SERVICE',
        label: 'Out of Service'
    }
];
export const VehicleTypes = [
    {
        value: 'BIKE',
        label: 'Bike'
    },
    {
        value: 'MOTORBIKE',
        label: 'Motorbike'
    },
    {
        value: 'CAR',
        label: 'Car'
    },
    {
        value: 'TRUCK',
        label: 'Truck'
    },
    {
        value: 'VAN',
        label: 'Van'
            
        },
    {
        value: 'OTHER',
        label: 'Other'
    }
];

export const DrivereStatuses = [
    {
        value: 'AVAILABLE',
        label: 'Available'
    },
    {
        value: 'ON_DELIVERY',
        label: 'On Delivery'
    },
    {
        value: 'ON_LEAVE',
        label: 'On Leave'
    },
    {
        value: 'SUSPENDED',
        label: 'Suspended'
    }
];
// 'PENDING' |'ASSIGNED' | 'PICKED_UP' | 'IN_TRANSIT'| 'AT_WAREHOUSE' |'OUT_FOR_DELIVERY' | 'DELIVERED' | 'FAILED' | 'RETURNED';
export const deliveryStatuses = [
    {
        value: 'PENDING',
        label: 'Pending'
    },
    {
        value: 'ASSIGNED',
        label: 'Assigned'
    },
    {
        value: 'PICKED_UP',
        label: 'Picked Up'
    },
    {
        value: 'IN_TRANSIT',
        label: 'In Transit'
    },
    {
        value: 'AT_WAREHOUSE',
        label: 'At Warehouse'
    },
    {
        value: 'OUT_FOR_DELIVERY',
        label: 'Out for Delivery'
    },
    {
        value: 'DELIVERED',
        label: 'Delivered'
    },
    {
        value: 'FAILED',
        label: 'Failed'
    },
    {
        value: 'RETURNED',
        label: 'Returned'
        }
];

// 'PAID' | 'UNPAID' | 'FAILED' | 'REFUNDED' | 'PENDING'

export const paymentStatuses = [
    {
        value: 'PAID',
        label: 'Paid'
    },
    {
        value: 'UNPAID',
        label: 'Unpaid'
    },
    {
        value: 'FAILED',
        label: 'Failed'
    },
    {
        value: 'REFUNDED',
        label: 'Refunded'
    },
    {
        value: 'PENDING',
        label: 'Pending'
    }
];

export const paymentMethods = [
    {
        value: 'CASH',
        label: 'Cash'
    },
    {
        value: 'CARD',
        label: 'Card'
    },
    {
        value: 'MOBILE_MONEY',
        label: 'Mobile Money'
    },
    {
        value: 'BANK_TRANSFER',
        label: 'Bank Transfer'
    },
    {
        value: 'STRIPE',
        label: 'Stripe'
    },
    {
        value: 'PAYPAL',
        label: 'PayPal'
    }
];
// pricing methods
export const PricingMethodss = [
    // create an empty
    {
        value: 'WEIGHT_BASED',
        label: 'Weight Based'
    },
    {
        value: 'ITEM_COUNT_BASED',
        label: 'Item Count Based'
    },
    {
        value: 'VOLUME_BASED',
        label: 'Volume Based'
    }
];