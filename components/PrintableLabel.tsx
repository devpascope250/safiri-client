// // components/PrintableLabel.tsx
// import React from 'react';
// import QRCode from 'react-qr-code';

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

// interface PrintableLabelProps {
//   order: Order;
//   websiteName?: string;
//   deliveryCompany?: string;
// }

// const PrintableLabel: React.FC<PrintableLabelProps> = ({ 
//   order, 
//   websiteName = "YourWebsite.com", 
//   deliveryCompany = "Fast Delivery Co." 
// }) => {
//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString();
//   };

//   // Calculate total items
//   const totalItems = order.orderItems.reduce((sum, item) => sum + item.quantity, 0);

//   return (
//     <div className="print-label p-1 w-[80mm] mx-auto text-xs" style={{ 
//     width: '80mm',
//     height: 'auto',
//     margin: '0 auto',
//     pageBreakAfter: 'always'
//   }}>
//       {/* Header with website and delivery company */}
//       <div className="flex justify-between items-center mb-1 border-b border-black pb-1">
//         <div className="font-bold">{websiteName}</div>
//         <div className="text-right text-2xs">{deliveryCompany}</div>
//       </div>

//       {/* Main content */}
//       <div className="flex justify-between mb-2">
//         {/* Order info */}
//         <div className="w-2/3 pr-2">
//           <div className="font-bold truncate">{order.customerName}</div>
//           <div className="text-2xs">Order: {order.id.slice(0, 8)}</div>
//           <div className="grid grid-cols-2 gap-x-1 gap-y-0 mt-1">
//             <div>
//               <span className="font-semibold">From:</span> {order.originWarehouse}
//             </div>
//             <div>
//               <span className="font-semibold">To:</span> {order.destinationWarehouse}
//             </div>
//             <div>
//               <span className="font-semibold">Recipient:</span> {order.recipientName}
//             </div>
//             <div>
//               <span className="font-semibold">Phone:</span> {order.customerPhone}
//             </div>
//             <div>
//               <span className="font-semibold">Date:</span> {formatDate(order.createdAt)}
//             </div>
//             <div>
//               <span className="font-semibold">Items:</span> {totalItems}
//             </div>
//           </div>
//         </div>

//         {/* QR Code */}
//         <div className="w-1/3 flex flex-col items-center">
//           <div className="w-20 h-20">
//             <QRCode
//               title={order.id}
//               value={JSON.stringify(order)} 
//               size={80}
//               level="H"
//               bgColor="#ffffff"
//               fgColor="#000000"
//             />
//           </div>
//           <div className="text-2xs text-center mt-1">Scan for details</div>
//         </div>
//       </div>

//       {/* Items summary */}
//       <div className="border-t border-black pt-1">
//         <div className="font-semibold text-center">Items Summary</div>
//         {order.orderItems.slice(0, 2).map((item) => (
//           <div key={item.id} className="flex justify-between">
//             <span className="truncate">{item.packageName}</span>
//             <span>{item.quantity} × {item.unitPrice}</span>
//           </div>
//         ))}
//         {order.orderItems.length > 2 && (
//           <div className="text-center text-2xs">+{order.orderItems.length - 2} more items</div>
//         )}
//         <div className="flex justify-between font-bold mt-1 border-t border-black pt-1">
//           <span>Total:</span>
//           <span>{order.totalAmount}</span>
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="text-center text-2xs mt-1">
//         {websiteName} • {deliveryCompany}
//       </div>
//     </div>
//   );
// };

// export default PrintableLabel;






// components/PrintableLabel.tsx
// import React from 'react';
// import QRCode from 'react-qr-code';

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

// interface PrintableLabelProps {
//   order: Order;
//   websiteName?: string;
//   deliveryCompany?: string;
// }

// const PrintableLabel: React.FC<PrintableLabelProps> = ({ 
//   order, 
//   websiteName = "YourWebsite.com", 
//   deliveryCompany = "Fast Delivery Co." 
// }) => {
//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString();
//   };

//   // Calculate total items
//   const totalItems = order.orderItems.reduce((sum, item) => sum + item.quantity, 0);

//   return (
//     <div className="print-label border rounded-lg p-4 bg-white shadow-sm w-[300px] mx-auto my-4">
//       {/* Header with website and delivery company */}
//       <div className="flex justify-between items-center mb-1 border-b border-black pb-1">
//         <div className="font-bold text-sm">{websiteName}</div>
//         <div className="text-right text-xs">{deliveryCompany}</div>
//       </div>

//       {/* Main content */}
//       <div className="flex justify-between mb-2">
//         {/* Order info */}
//         <div className="w-2/3 pr-2">
//           <div className="font-bold truncate">{order.customerName}</div>
//           <div className="text-xs">Order: {order.id.slice(0, 8)}</div>
//           <div className="grid grid-cols-2 gap-x-1 gap-y-0 mt-1 text-xs">
//             <div>
//               <span className="font-semibold">From:</span> {order.originWarehouse}
//             </div>
//             <div>
//               <span className="font-semibold">To:</span> {order.destinationWarehouse}
//             </div>
//             <div>
//               <span className="font-semibold">Recipient:</span> {order.recipientName}
//             </div>
//             <div>
//               <span className="font-semibold">Phone:</span> {order.customerPhone}
//             </div>
//             <div>
//               <span className="font-semibold">Date:</span> {formatDate(order.createdAt)}
//             </div>
//             <div>
//               <span className="font-semibold">Items:</span> {totalItems}
//             </div>
//           </div>
//         </div>

//         {/* QR Code */}
//         <div className="w-1/3 flex flex-col items-center">
//           <div className="w-20 h-20">
//             <QRCode
//               title={order.id}
//               value={JSON.stringify(order)} 
//               size={80}
//               level="H"
//               bgColor="#ffffff"
//               fgColor="#000000"
//             />
//           </div>
//           <div className="text-xs text-center mt-1">Scan for details</div>
//         </div>
//       </div>

//       {/* Items summary */}
//       <div className="border-t border-black pt-1 text-xs">
//         <div className="font-semibold text-center">Items Summary</div>
//         {order.orderItems.slice(0, 2).map((item) => (
//           <div key={item.id} className="flex justify-between">
//             <span className="truncate">{item.packageName}</span>
//             <span>{item.quantity} × {item.unitPrice}</span>
//           </div>
//         ))}
//         {order.orderItems.length > 2 && (
//           <div className="text-center text-xs">+{order.orderItems.length - 2} more items</div>
//         )}
//         <div className="flex justify-between font-bold mt-1 border-t border-black pt-1">
//           <span>Total:</span>
//           <span>{order.totalAmount}</span>
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="text-center text-xs mt-1">
//         {websiteName} • {deliveryCompany}
//       </div>
//     </div>
//   );
// };

// export default PrintableLabel;






// components/PrintableLabel.tsx
// import React from 'react';
// import QRCode from 'react-qr-code';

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

// interface PrintableLabelProps {
//   order: Order;
//   websiteName?: string;
//   deliveryCompany?: string;
// }

// const PrintableLabel: React.FC<PrintableLabelProps> = ({ 
//   order, 
//   websiteName = "YourWebsite.com", 
//   deliveryCompany = "Fast Delivery Co." 
// }) => {
//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString();
//   };

//   // Calculate total items
//   const totalItems = order.orderItems.reduce((sum, item) => sum + item.quantity, 0);

//   return (
//     <div className="print-label bg-white p-2 w-[80mm] mx-auto border rounded-lg p-4" style={{ 
//       width: '80mm',
//       height: 'auto',
//       margin: '0 auto',
//       pageBreakAfter: 'always'
//     }}>
//       {/* Header with website and delivery company */}
//       <div className="flex justify-between items-center mb-1 pb-1 border-b border-gray-200">
//         <div className="font-bold text-xs">{websiteName}</div>
//         <div className="text-right text-2xs">{deliveryCompany}</div>
//       </div>

//       {/* Main content */}
//       <div className="flex justify-between mb-1">
//         {/* Order info */}
//         <div className="w-2/3 pr-1">
//           <div className="font-bold text-sm truncate">{order.customerName}</div>
//           <div className="text-2xs">Order: {order.id.slice(0, 8)}</div>
//           <div className="grid grid-cols-2 gap-x-1 gap-y-0 mt-1 text-2xs">
//             <div>
//               <span className="font-semibold">From:</span> {order.originWarehouse}
//             </div>
//             <div>
//               <span className="font-semibold">To:</span> {order.destinationWarehouse}
//             </div>
//             <div>
//               <span className="font-semibold">Recipient:</span> {order.recipientName}
//             </div>
//             <div>
//               <span className="font-semibold">Phone:</span> {order.customerPhone}
//             </div>
//             <div>
//               <span className="font-semibold">Date:</span> {formatDate(order.createdAt)}
//             </div>
//             <div>
//               <span className="font-semibold">Items:</span> {totalItems}
//             </div>
//           </div>
//         </div>

//         {/* QR Code */}
//         <div className="w-1/3 flex flex-col items-center">
//           <div className="w-16 h-16">
//             <QRCode
//               title={order.id}
//               value={JSON.stringify(order)} 
//               size={64}
//               level="H"
//               bgColor="#ffffff"
//               fgColor="#000000"
//             />
//           </div>
//           <div className="text-2xs text-center mt-1">Scan for details</div>
//         </div>
//       </div>

//       {/* Items summary */}
//       <div className="border-t border-gray-200 pt-1 mt-1">
//         <div className="font-semibold text-center text-xs">Items Summary</div>
//         {order.orderItems.slice(0, 2).map((item) => (
//           <div key={item.id} className="flex justify-between text-2xs">
//             <span className="truncate">{item.packageName}</span>
//             <span>{item.quantity} × {item.unitPrice}</span>
//           </div>
//         ))}
//         {order.orderItems.length > 2 && (
//           <div className="text-center text-2xs">+{order.orderItems.length - 2} more items</div>
//         )}
//         <div className="flex justify-between font-bold mt-1 border-t border-gray-200 pt-1 text-xs">
//           <span>Total:</span>
//           <span>{order.totalAmount}</span>
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="text-center text-2xs mt-1">
//         {websiteName} • {deliveryCompany}
//       </div>
//     </div>
//   );
// };

// export default PrintableLabel;




import React from 'react';
import QRCode from 'react-qr-code';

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

interface PrintableLabelProps {
  order: Order;
  websiteName?: string;
  deliveryCompany?: string;
}

const PrintableLabel: React.FC<PrintableLabelProps> = ({
  order,
  websiteName = process.env.NEXT_PUBLIC_MY_APP_NAME,
  deliveryCompany = order?.partner?.name,
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const totalItems = (order.orderItems as OrderItem[]).reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="border rounded-lg p-4 bg-white shadow-sm w-[300px] mx-auto my-4"
      style={{
        width: '300px',
        margin: '0 auto',
        pageBreakAfter: 'always'
      }}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-1 border-b border-black pb-1">
        <div className="font-bold text-sm">{websiteName}</div>
        <div className="text-right text-xs">{deliveryCompany}</div>
      </div>

      {/* Main content */}
      <div className="flex justify-between mb-2">
        {/* Order info */}
        <div className="w-2/3 pr-2">
          <div className="font-bold truncate">{order.customerName}</div>
          <div className="text-xs">Order: {String(order.id)}</div>
          <div className="grid grid-cols-2 gap-x-1 gap-y-0 mt-1 text-xs">
            <div>
              <span className="font-semibold">From:</span> {order.originWarehouseName}
            </div>
            <div>
              <span className="font-semibold">To:</span> {order.destinationWarehouseName}
            </div>
            <div>
              <span className="font-semibold">Recipient:</span> {order.recipientName}
            </div>
            <div>
              <span className="font-semibold">Phone:</span> {order.customerPhone}
            </div>
            <div>
              <span className="font-semibold">Date:</span> {formatDate(order.createdAt)}
            </div>
            <div>
              <span className="font-semibold">Items:</span> {totalItems}
            </div>
          </div>
        </div>

        {/* QR Code */}
        <div className="w-1/3 flex flex-col items-center">
          <div className="w-20 h-20">
            <QRCode
              title={order.id.toString()}
              value={JSON.stringify(order)}
              size={80}
              // level="H"
              // bgColor="#ffffff"
              // fgColor="#000000"
            />
          </div>
          <div className="text-xs text-center mt-1">Scan for details</div>
        </div>
      </div>

      {/* Items summary */}
      <div className="border-t border-black pt-1 text-xs">
        <div className="font-semibold text-center">Items Summary</div>
        {(order.orderItems as OrderItem[]).slice(0, 4).map((item) => (
          <div key={item.id} className="flex justify-between">
            <span className="truncate">{item.packageName}</span>
            <span>
                        {item.pricingMethod ==="WEIGHT_BASED" &&`${item.weight}kg × ${item.totalAmount}`}
                        {item.pricingMethod ==="ITEM_COUNT_BASED" &&`${item.quantity} × ${item.totalAmount}`}
                        {item.pricingMethod ==="VOLUME_BASED" &&`${item.volume}cm³ × ${item.totalAmount}`}
                      </span>
          </div>
        ))}
        {(order.orderItems as OrderItem[])?.length > 4 && (
          <div className="text-center text-xs">+{(order.orderItems as OrderItem[]).length - 4} more items</div>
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
    </div>
  );
};

export default PrintableLabel;