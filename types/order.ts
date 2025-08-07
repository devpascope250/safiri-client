
// --- Type Definitions ---
interface OrderItem {
  id: number;
  orderId: number;
  packageName: string;
  packagePicture: string | null; // Assuming packagePicture will be a URL or base64 string if displayed
  quantity: number;
  totalAmount: number;
  pricingMethod: pricingMethods;
  weight: number;
  height: number;
  width: number;
  length: number;
  volume: number;
  notes: string;
  priceRule: PricingPackage;
}

interface Order {
  id: number;
  orderNumber: string;
  originWarehouseId: string;
  destinationWarehouseId: string;
  customerName: string;
  customerPhone: string;
  recipientName?: string;
  deliveryType: string;
  originWarehouseName: string;
  totalAmount: number;
  destinationWarehouseName: string;
  destinationAddress: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  orderItems?: OrderItem[]; // Optional, as some users don't have it in your dummy data
  partner?: {
    name: string;
  },
  createdAt: string;
}

// for order status

// DRAFT
//   PENDING
//   PROCESSING
//   READY_FOR_DISPATCH
//   DISPATCHED
//   IN_TRANSIT
//   AT_WAREHOUSE
//   OUT_FOR_DELIVERY
//   DELIVERED
//   CANCELLED
//   RETURNED

type OrderStatus = 'DRAFT' | 'PENDING' | 'PROCESSING' | 'READY_FOR_DISPATCH' | 'DISPATCHED' | 'IN_TRANSIT' | 'AT_WAREHOUSE' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED' | 'RETURNED';
type PaymentStatus = 'PAID' | 'UNPAID' | 'FAILED' | 'REFUNDED' | 'PENDING';