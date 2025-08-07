import React from "react";
import QRCode from "react-qr-code";

interface Warehouse {
  id: string;
  name: string;
  address: string;
  city: string;
  latitude?: number;
  longitude?: number;
}

interface OrderItem {
  id: string;
  packageName: string;
  totalAmount: number;
  pricingMethod: pricingMethods,
  quantity: number;
  width: number;
  weight: number;
  height: number;
  length?: string;
  volume?: string | null;
  notes?: string | null;
  packagePicture: string;
  priceRule: PricingPackage;
}

interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  deliveryType: string;
  destinationAddress: string;
  destinationWarehouse: Warehouse;
  originWarehouse: Warehouse;
  paymentStatus: string;
  qrCode: string;
  recipientName: string;
  status: string;
  totalAmount: string;
  items: OrderItem[];
  deliveredAt: string | null;
  scheduledTime: string | null;
}

interface InvoiceData {
  id: string;
  createdAt: string;
  dueDate: string;
  orderId: string;
  order: Order;
  amount: string;
  paidAmount: string;
  paidAt: string | null;
  status: string;
}

const Invoice: React.FC<{ invoice: InvoiceData }> = ({ invoice }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const order = invoice.order;
  console.log(order);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">INVOICE</h1>
          <p className="text-gray-600">Invoice #: {invoice.id.split("-")[0]}</p>
          <p className="text-gray-600">Order #: {order.id.split("-")[0]}</p>
        </div>
        <div className="text-right">
          <p className="text-gray-600">Date: {formatDate(invoice.createdAt)}</p>
          <p className="text-gray-600">
            Due Date: {formatDate(invoice.dueDate)}
          </p>
          <p
            className={`font-semibold ${
              invoice.status === "PAID" ? "text-green-600" : "text-red-600"
            }`}
          >
            Status: {invoice.status}
          </p>
        </div>
      </div>

      {/* Order and Customer Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Customer Information
          </h2>
          <p className="text-gray-600">Name: {order.customerName}</p>
          <p className="text-gray-600">Phone: {order.customerPhone}</p>
          {order.customerEmail && (
            <p className="text-gray-600">Email: {order.customerEmail}</p>
          )}
          {order.recipientName && (
            <p className="text-gray-600">Recipient: {order.recipientName}</p>
          )}
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Delivery Information
          </h2>
          <p className="text-gray-600">
            Delivery Type: {order.deliveryType.replace("_", " ").toLowerCase()}
          </p>
          <p className="text-gray-600">
            From: {order.originWarehouse.name} ({order.originWarehouse.city})
          </p>
          <p className="text-gray-600">
            To: {order.destinationWarehouse.name} (
            {order.destinationWarehouse.city})
          </p>
          {order.destinationAddress && (
            <p className="text-gray-600">Address: {order.destinationAddress}</p>
          )}
          {order.deliveredAt ? (
            <p className="text-gray-600">
              Delivered At: {formatDate(order.deliveredAt)}
            </p>
          ) : order.scheduledTime ? (
            <p className="text-gray-600">
              Scheduled Time: {formatDate(order.scheduledTime)}
            </p>
          ) : (
            <p className="text-gray-600">Delivery Status: Pending</p>
          )}
        </div>
      </div>

      {/* Order Items */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Order Items
        </h2>
        {order.items && order.items.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Item
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Base Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {order.items.map((item) => (
                  <tr key={item.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {item.packagePicture && (
                          <div className="flex-shrink-0 h-10 w-10">
                            <img
                              className="h-10 w-10 rounded-full"
                              src={item.packagePicture}
                              alt={item.packageName}
                            />
                          </div>
                        )}
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {item.packageName}
                          </div>
                          {item.length && (
                            <div className="text-sm text-gray-500">
                              Length: {item.length}cm
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {
                        item?.pricingMethod === "ITEM_COUNT_BASED" &&
                      `(${item?.quantity} X ${item?.priceRule?.pricePerItem} ) + ${item?.priceRule.basePrice} RWF`
                      }
                      {
                        item?.pricingMethod === "WEIGHT_BASED" &&
                      `(${item?.weight} X ${item?.priceRule?.pricePerKg} ) + ${item?.priceRule.basePrice} RWF`
                      }
                      {
                        item?.pricingMethod === "VOLUME_BASED" &&
                      `(${item?.volume} X ${item?.priceRule?.pricePerVolume} ) + ${item?.priceRule.basePrice} RWF`
                      }
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.priceRule?.basePrice} RWF
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.totalAmount} RWF
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">No items in this order</p>
        )}
      </div>

      {/* Summary */}
      <div className="flex justify-end">
        <div className="w-full md:w-1/3">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Invoice Summary
            </h3>
            <div className="flex justify-between mb-2">
              {/* <span className="text-gray-600">Subtotal:</span>
              <span className="text-gray-800">
                {parseInt(invoice.amount).toLocaleString()} RWF
              </span> */}
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Paid&nbsp;Amount:</span>
              <span className="text-gray-800">
                {parseInt(invoice.paidAmount).toLocaleString()} RWF
              </span>
            </div>
            <div className="border-t border-gray-200 my-2"></div>
            {/* <div className="flex justify-between font-bold text-lg">
              <span>Balance Due:</span>
              <span>
                {(
                  parseInt(invoice.amount) - parseInt(invoice.paidAmount)
                ).toLocaleString()}{" "}
                RWF
              </span>
            </div> */}
          </div>
        </div>
      </div>

      {/* QR Code and Footer */}
      <div className="mt-8 pt-4 border-t flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-sm text-gray-500">Thank you for your business!</p>
          {invoice.paidAt && (
            <p className="text-sm text-gray-500">
              Paid on: {formatDate(invoice.paidAt)}
            </p>
          )}
        </div>
        <div className="flex items-center">
          <div className="mr-4">
            <p className="text-sm font-semibold text-gray-700">
              Order QR Code:
            </p>
          </div>
          <div className="bg-white p-2 border rounded">
            <QRCode size={80} value={order.qrCode} title={order.id} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Invoice;
