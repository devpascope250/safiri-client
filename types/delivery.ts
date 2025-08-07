interface Delivery {
  id: number;
  orderId: number;
  carrierName: string;
  deliveryNumber: string;
  recipientName: string;
  proofOfDelivery: string; // URL to the proof of delivery image
  deliveryType: string; // e.g., "Standard", "Express"
  originWarehouseName: string;
  destinationWarehouseName: string;
  status: DeliveryStatus
  createdAt: string;
}

type DeliveryStatus = 'PENDING' | 'ASSIGNED' | 'PICKED_UP' | 'IN_TRANSIT' | 'AT_WAREHOUSE' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'FAILED' | 'RETURNED'; // Delivery status,

interface trackDeliveryEvent {
  originWarehouse: warehouseCordinates,
  destinationWarehouse: warehouseCordinates,
  trackingEvents: {
    latitude: number;
    longitude: number;
  }
}

interface warehouseCordinates {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
}