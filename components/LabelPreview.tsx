import React, { useEffect } from "react";
import QRCode from "react-qr-code";

// interface OrderItem {
//   id: string;
//   packageName: string;
//   quantity: number;
//   unitPrice: string;
//   packagePicture?: string;
//   length?: number | null;
//   volume?: number | null;
//   notes?: string | null;
// }

// interface Order {
//   id: string;
//   createdAt: string;
//   customerName: string;
//   customerPhone: string;
//   deliveryType: string;
//   destinationAddress: string;
//   destinationWarehouse: string;
//   orderItems: OrderItem[];
//   originWarehouse: string;
//   paymentStatus: string;
//   qrCode: string;
//   recipientName: string;
//   status: string;
//   totalAmount: string;
// }

interface LabelPreviewProps {
  orders: Order[];
  onPrint: (orderIds: string[]) => void;
  onClose: () => void;
  websiteName?: string;
  deliveryCompany?: string;
}

const LabelPreview: React.FC<LabelPreviewProps> = ({
  orders,
  onPrint,
  onClose,
  websiteName = process.env.NEXT_PUBLIC_MY_APP_NAME,
  deliveryCompany = orders[0]?.partner?.name,
}) => {
 
  // Handle header z-index and body overflow
  useEffect(() => {
    const header = document.querySelector(".header-zIndex");

    if (orders) {
      // When modal opens
      document.body.style.overflow = "hidden";
      if (header) {
        header.classList.add("z-0");
        header.classList.remove("z-10");
      }
    } else {
      // When modal closes
      document.body.style.overflow = "";
      if (header) {
        header.classList.remove("z-0");
        header.classList.add("z-10");
      }
    }

    // Cleanup function
    return () => {
      document.body.style.overflow = "";
      if (header) {
        header.classList.remove("z-0");
        header.classList.add("z-10");
      }
    };
  }, [orders, onClose]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const printLabel = (orderId: string) => {
    onPrint([orderId]);
  };

  const printAllLabels = () => {
    onPrint(orders?.map((order) => order.id.toString()));
  };

  // Calculate total items for an order
  const getTotalItems = (orderItems: OrderItem[]) => {
    return orderItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 header-zIndex">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Order Labels Preview</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border rounded-lg p-4 bg-white shadow-sm w-[300px]"
              >
                {/* Header with website and delivery company */}
                <div className="flex justify-between items-center mb-1 border-b border-black pb-1">
                  <div className="font-bold text-sm">{websiteName}</div>
                  <div className="text-right text-xs">{deliveryCompany}</div>
                </div>

                <div className="flex justify-between mb-2">
                  {/* Order info */}
                  <div className="w-2/3 pr-2">
                    <div className="font-bold truncate">
                      {order.customerName}
                    </div>
                    <div className="text-xs">Order: {order.id}</div>
                    <div className="grid grid-cols-2 gap-x-1 gap-y-0 mt-1 text-xs">
                      <div>
                        <span className="font-semibold">From:</span>{" "}
                        {order.originWarehouseName}
                      </div>
                      <div>
                        <span className="font-semibold">To:</span>{" "}
                        {order.destinationWarehouseName}
                      </div>
                      <div>
                        <span className="font-semibold">Recipient:</span>{" "}
                        {order.recipientName}
                      </div>
                      <div>
                        <span className="font-semibold">Phone:</span>{" "}
                        {order.customerPhone}
                      </div>
                      <div>
                        <span className="font-semibold">Date:</span>{" "}
                        {formatDate(order.createdAt)}
                      </div>
                      <div>
                        <span className="font-semibold">Items:</span>{" "}
                        {getTotalItems(order?.orderItems as OrderItem[])}
                      </div>
                    </div>
                  </div>

                  {/* QR Code */}
                  <div className="w-1/3 flex flex-col items-center">
                    <div className="w-20 h-20">
                      <QRCode
                        title={order.orderNumber}
                        value={JSON.stringify(order)}
                        size={80}
                        // level="H"
                      />
                    </div>
                    <div className="text-xs text-center mt-1">
                      Scan for details
                    </div>
                  </div>
                </div>

                {/* Items summary */}
                <div className="border-t border-black pt-1 text-xs">
                  <div className="font-semibold text-center">Items Summary</div>
                  {(order.orderItems as OrderItem[]).slice(0, 4).map((item: any) => (
                    <div key={item.id} className="flex justify-between">
                      <span className="truncate">{item.packageName}</span>
                      <span>
                        {item.pricingMethod ==="WEIGHT_BASED" &&`${item.weight}kg × ${item.totalAmount}`}
                        {item.pricingMethod ==="ITEM_COUNT_BASED" &&`${item.quantity} × ${item.totalAmount}`}
                        {item.pricingMethod ==="VOLUME_BASED" &&`${item.volume}cm³ × ${item.totalAmount}`}
                      </span>
                    </div>
                  ))}
                  {(order.orderItems as OrderItem[]).length > 4 && (
                    <div className="text-center text-xs">
                      +{(order.orderItems as OrderItem[]).length - 4} more items
                    </div>
                  )}
                  <div className="flex justify-between font-bold mt-1 border-t border-black pt-1">
                    <span>Total:</span>
                    <span>{order.totalAmount}</span>
                  </div>
                </div>

                {/* Footer */}
                <div className="text-center text-xs mt-1">
                  {websiteName} • {deliveryCompany}
                </div>

                <div className="mt-3 flex justify-end">
                  <button
                    onClick={() => printLabel(order.id.toString())}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                  >
                    Print This Label
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-between">
            <button
              onClick={printAllLabels}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
            >
              Print All Labels
            </button>
            <button
              onClick={onClose}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LabelPreview;
