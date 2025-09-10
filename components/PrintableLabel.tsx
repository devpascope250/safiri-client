// import React from 'react';
// import QRCode from 'react-qr-code';

// interface OrderItem {
//   id: string;
//   packageName: string;
//   pricingMethod: 'WEIGHT_BASED' | 'ITEM_COUNT_BASED' | 'VOLUME_BASED';
//   weight?: number;
//   quantity?: number;
//   volume?: number;
//   totalAmount: number;
// }

// export interface LabelOrder {
//   id: string;
//   customerName: string;
//   customerPhone: string;
//   recipientName: string;
//   originWarehouseName: string;
//   destinationWarehouseName: string;
//   destinationAddress: string;
//   createdAt: string;
//   totalAmount: number;
//   status: string;
//   orderItems: OrderItem[];
//   partner?: {
//     name: string;
//   };
// }

// interface PrintableLabelProps {
//   order: LabelOrder;
//   websiteName?: string;
//   deliveryCompany?: string;
// }

// const PrintableLabel: React.FC<PrintableLabelProps> = ({
//   order,
//   websiteName = process.env.NEXT_PUBLIC_MY_APP_NAME || 'COMPANY NAME',
//   deliveryCompany = order?.partner?.name || 'DELIVERY PARTNER',
// }) => {
//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-GB', {
//       day: '2-digit',
//       month: 'short',
//       year: '2-digit'
//     });
//   };

//   const totalItems = order.orderItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

//   return (
//     <div
//       className="shipping-label print-label"
//       style={{
//         width: '76mm',
//         height: '130mm',
//         padding: '2mm',
//         fontSize: '10px',
//         color: '#222',
//         background: '#fff',
//         fontFamily: "'Courier New', monospace",
//         boxSizing: 'border-box',
//         display: 'flex',
//         flexDirection: 'column',
//         gap: '1mm',
//         pageBreakAfter: 'always',
//         border: '1px solid #222',
//         margin: 0,
//         overflow: 'hidden'
//       }}
//     >
//       {/* Header */}
//       <div className="label-header" style={{
//         display: 'flex',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         borderBottom: '1px solid #222',
//         paddingBottom: '1mm'
//       }}>
//         <div className="logo" style={{
//           width: '20mm',
//           height: '9mm',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           fontWeight: 700,
//           fontSize: '9px',
//           background: '#2c3e50',
//           color: '#fff',
//           padding: '0.5mm'
//         }}>
//           {websiteName.split(' ')[0] || 'COMPANY'}
//         </div>
//         <div className="company-name" style={{
//           fontWeight: 700,
//           fontSize: '12px',
//           textAlign: 'center',
//           flexGrow: 1,
//           color: '#2c3e50'
//         }}>
//           {websiteName.length > 20 ? websiteName.substring(0, 20) + '...' : websiteName}
//         </div>
//         <div className="logo logo-right" style={{
//           width: '20mm',
//           height: '9mm',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           fontWeight: 700,
//           fontSize: '9px',
//           background: '#3498db',
//           color: '#fff',
//           padding: '0.5mm'
//         }}>
//           {deliveryCompany.split(' ')[0] || 'PARTNER'}
//         </div>
//       </div>

//       {/* Order Info */}
//       <div className="order-info" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1mm' }}>
//         <div className="info-left" style={{ width: '60%' }}>
//           <div style={{ fontWeight: 700, fontSize: '11px', marginBottom: '1mm', color: '#222' }}>
//             ORDER: {String(order.id).slice(-8)}
//           </div>
//           <div className="info-grid" style={{
//             display: 'grid',
//             gridTemplateColumns: '1fr 1fr',
//             gap: '0.5mm',
//             fontSize: '10px'
//           }}>
//             <div><span className="bold-text">From:</span> {order.originWarehouseName.substring(0, 12)}</div>
//             <div><span className="bold-text">To:</span> {order.destinationWarehouseName.substring(0, 12)}</div>
//             <div><span className="bold-text">Customer:</span> {order.customerName.substring(0, 10)}</div>
//             <div><span className="bold-text">Phone:</span> {order.customerPhone.substring(0, 10)}</div>
//             <div><span className="bold-text">Date:</span> {formatDate(order.createdAt)}</div>
//             <div><span className="bold-text">Items:</span> {totalItems}</div>
//           </div>
//         </div>
//         {/* QR Code */}
//         <div className="qr-section" style={{
//           width: '40%',
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'center',
//           justifyContent: 'center'
//         }}>
//           <div className="qr-code" style={{
//             width: '24mm',
//             height: '24mm',
//             background: '#f0f0f0',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             border: '1px solid #ccc'
//           }}>
//             <QRCode
//               title={order.id.toString()}
//               value={JSON.stringify({
//                 id: order.id,
//                 c: order.customerName.substring(0, 3),
//                 o: order.originWarehouseName.substring(0, 3),
//                 d: order.destinationWarehouseName.substring(0, 3)
//               })}
//               size={80}
//               bgColor="#fff"
//               fgColor="#222"
//             />
//           </div>
//           <div style={{
//             fontSize: '8px',
//             textAlign: 'center',
//             marginTop: '1mm',
//             fontWeight: 700,
//             color: '#222'
//           }}>
//             SCAN FOR DETAILS
//           </div>
//         </div>
//       </div>

//       {/* Delivery Address */}
//       <div className="address-section" style={{
//         borderTop: '1px dashed #222',
//         borderBottom: '1px dashed #222',
//         padding: '1mm 0',
//         minHeight: '16mm',
//         color: '#222'
//       }}>
//         <div style={{ fontWeight: 700, marginBottom: '0.5mm', fontSize: '10px' }}>DELIVER TO:</div>
//         <div style={{ fontWeight: 700, fontSize: '11px', marginBottom: '0.5mm', color: '#222' }}>
//           {order.recipientName.substring(0, 22)}
//         </div>
//         <div style={{ fontSize: '10px', lineHeight: '1.2', color: '#222' }}>
//           {order.destinationAddress.split(',').map((line, index) => (
//             <div key={index}>{line.trim()}</div>
//           )).slice(0, 3)}
//         </div>
//       </div>

//       {/* Items Summary */}
//       <div className="items-section" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '28mm', color: '#222' }}>
//         <div className="items-header" style={{
//           fontWeight: 700,
//           textAlign: 'center',
//           borderBottom: '1px solid #222',
//           marginBottom: '1mm',
//           padding: '0.5mm',
//           fontSize: '10px',
//           color: '#2c3e50',
//           background: '#f8f9fa'
//         }}>
//           ITEMS SUMMARY
//         </div>
//         <div style={{ flex: 1 }}>
//           {order.orderItems.slice(0, 2).map((item) => (
//             <div key={item.id} className="item-row" style={{
//               display: 'flex',
//               justifyContent: 'space-between',
//               marginBottom: '0.5mm',
//               padding: '0.5mm',
//               fontSize: '10px'
//             }}>
//               <span style={{ width: '60%', fontWeight: 700, color: '#222' }}>
//                 {item.packageName.substring(0, 18)}
//                 {item.packageName.length > 18 ? '...' : ''}
//               </span>
//               <span style={{ fontWeight: 700, textAlign: 'right', width: '40%', color: '#222' }}>
//                 {item.pricingMethod === "WEIGHT_BASED" && `${item.weight}kg`}
//                 {item.pricingMethod === "ITEM_COUNT_BASED" && `${item.quantity}pcs`}
//                 {item.pricingMethod === "VOLUME_BASED" && `${item.volume}cm³`}
//                 <br />
//                 RWF {item.totalAmount.toLocaleString()}
//               </span>
//             </div>
//           ))}
//           {order.orderItems.length > 2 && (
//             <div style={{
//               textAlign: 'center',
//               fontSize: '9px',
//               fontStyle: 'italic',
//               marginTop: '1mm',
//               color: '#222'
//             }}>
//               +{order.orderItems.length - 2} more items
//             </div>
//           )}
//         </div>
//         {/* Total */}
//         <div className="total-section" style={{
//           display: 'flex',
//           justifyContent: 'space-between',
//           fontWeight: 700,
//           borderTop: '2px solid #222',
//           paddingTop: '1mm',
//           fontSize: '11px',
//           background: '#2c3e50',
//           color: '#fff',
//           padding: '1mm',
//           marginTop: 'auto'
//         }}>
//           <span>TOTAL AMOUNT:</span>
//           <span>RWF {order.totalAmount.toLocaleString()}</span>
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="label-footer" style={{
//         display: 'flex',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         borderTop: '1px solid #222',
//         paddingTop: '1mm',
//         fontSize: '9px',
//         color: '#222'
//       }}>
//         <div style={{ fontWeight: 700 }}>{websiteName.substring(0, 12)}</div>
//         <div className="status-badge" style={{
//           backgroundColor: '#27ae60',
//           color: '#fff',
//           padding: '0.5mm 1.5mm',
//           borderRadius: '1mm',
//           fontWeight: 700,
//           fontSize: '9px'
//         }}>
//           {order.status}
//         </div>
//         <div style={{ fontWeight: 700 }}>{deliveryCompany.substring(0, 12)}</div>
//       </div>
//     </div>
//   );
// };

// export default PrintableLabel;




import React from 'react';
import QRCode from 'react-qr-code';
import Barcode from 'react-barcode';

interface PrintableLabelProps {
  order: Order;
  websiteName?: string;
  deliveryCompany?: string;
}

const PrintableLabel: React.FC<PrintableLabelProps> = ({
  order,
  websiteName = process.env.NEXT_PUBLIC_MY_APP_NAME || 'Company Name',
  deliveryCompany = order?.partner?.name || 'Delivery Partner',
}) => {
  // Calculate total items and weight
  const totalItems = order.orderItems?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  const totalWeight = order.orderItems?.reduce((sum, item) => sum + (item.weight || 0), 0) || 0;

  return (
    <div
      className="shipping-label"
      style={{
        width: '100mm',
        height: '150mm',
        padding: '4mm',
        fontSize: '12px',
        color: '#000',
        background: '#fff',
        fontFamily: 'monospace',
        fontWeight: '500',
        border: '1px solid #000',
        display: 'flex',
        flexDirection: 'column',
        gap: '3mm',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', borderBottom: '1px solid #000', paddingBottom: '2mm' }}>
        <div style={{ width: '30mm', height: '30mm' }}>
          <QRCode value={order.qrCode || order.id.toString()} size={90} title={websiteName} />
        </div>
        <div style={{ flex: 1, textAlign: 'left', paddingLeft: '4mm' }}>
          <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{websiteName}</div>
          <div><strong>Carrier:</strong> {deliveryCompany}</div>
          <div><strong>From:</strong> {order.originWarehouseName}</div>
          <div><strong>Order ID:</strong> {order.orderCode}</div>
        </div>
      </div>

      {/* From / To */}
      <div style={{ lineHeight: '1.5', borderBottom: '1px solid #000', paddingBottom: '2mm' }}>
        <div><b>From:</b> {order.originWarehouseName}</div>
        <div><b>To:</b> {order.destinationWarehouseName}</div>
        <div><b>Address:</b> {order.destinationAddress}</div>
      </div>

      {/* Recipient */}
      <div style={{ lineHeight: '1.4', borderBottom: '1px solid #000', paddingBottom: '2mm' }}>
        <div><b>Recipient:</b> {order.recipientName || order.customerName}</div>
        <div><b>Phone:</b> {order.customerPhone}</div>
      </div>

      {/* Order Details */}
      <div style={{ lineHeight: '1.4', borderBottom: '1px solid #000', paddingBottom: '2mm' }}>
        <div><b>Order Date:</b> {new Date(order.createdAt).toLocaleDateString()}</div>
        <div><b>Delivery Type:</b> {order.deliveryType.replace(/_/g, ' ')}</div>
        <div><b>Status:</b> {order.status}</div>
        <div><b>Payment:</b> {order.paymentStatus}</div>
      </div>

      {/* Package Details */}
      <div style={{ display: 'flex', borderBottom: '1px solid #000', padding: '2mm 0' }}>
        <div style={{ width: '35%', textAlign: 'center', fontWeight: 'bold' }}>
          <div style={{ fontSize: '20px' }}>📦</div>
          FRAGILE
        </div>
        <div style={{ flex: 1, fontSize: '11px', lineHeight: '1.5' }}>
          {order.orderItems?.map((item) => (
            <div key={item.id} style={{ marginBottom: '1mm' }}>
              <b>{item.packageName}</b>
              {item.pricingMethod === "WEIGHT_BASED" && (
                <>: {item.quantity} × {item.weight} kg</>
              )}
              {item.pricingMethod === "ITEM_COUNT_BASED" && (
                <>: {item.quantity} items</>
              )}
              {item.pricingMethod === "VOLUME_BASED" && (
                <>: {item.quantity} × {item.volume} m³</>
              )}
            </div>
          ))}
          <div><b>Total Items:</b> {totalItems}</div>
          {totalWeight > 0 && <div><b>Total Weight:</b> {totalWeight} kg</div>}
        </div>
      </div>

      {/* Barcode */}
      <div style={{ textAlign: 'center', marginTop: 'auto' }}>
        <Barcode
          value={order.orderCode}
          height={50}
          width={1.33}
          fontSize={12}
          displayValue
          ean128
        />
      </div>
    </div>
  );
};

export default PrintableLabel;