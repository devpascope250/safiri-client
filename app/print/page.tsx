'use client'
import { useState, useEffect } from 'react';
import Head from 'next/head';

interface OrderItem {
  id: string;
  packageName: string;
  pricingMethod: 'WEIGHT_BASED' | 'ITEM_COUNT_BASED' | 'VOLUME_BASED';
  weight?: number;
  quantity?: number;
  volume?: number;
  totalAmount: number;
}

interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  recipientName: string;
  originWarehouseName: string;
  destinationWarehouseName: string;
  destinationAddress: string;
  createdAt: string;
  totalAmount: number;
  status: string;
  orderItems: OrderItem[];
}

export default function ShippingLabelGenerator() {
  const [company, setCompany] = useState('QuickShip Logistics');
  const [deliveryCompany, setDeliveryCompany] = useState('Express Delivery Co.');
  const [status, setStatus] = useState('IN_TRANSIT');
  const [count, setCount] = useState(3);
  const [orders, setOrders] = useState<Order[]>([]);

  // Sample order data
  const sampleOrder: Order = {
    id: 'ORD-2023-08752',
    customerName: 'John Smith',
    customerPhone: '+1-555-0123',
    recipientName: 'Sarah Johnson',
    originWarehouseName: 'NY Warehouse',
    destinationWarehouseName: 'LA Distribution',
    destinationAddress: '123 Commerce St, Suite 45, Los Angeles, CA 90001, United States',
    createdAt: '2023-10-15T08:30:00Z',
    totalAmount: 12450,
    status: 'IN_TRANSIT',
    orderItems: [
      {
        id: 'item1',
        packageName: 'Electronics Package',
        pricingMethod: 'WEIGHT_BASED',
        weight: 2.5,
        totalAmount: 4500
      },
      {
        id: 'item2',
        packageName: 'Clothing Bundle',
        pricingMethod: 'ITEM_COUNT_BASED',
        quantity: 3,
        totalAmount: 7950
      },
      {
        id: 'item3',
        packageName: 'Office Supplies',
        pricingMethod: 'ITEM_COUNT_BASED',
        quantity: 5,
        totalAmount: 3250
      }
    ]
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: '2-digit'
    });
  };

  const generateLabels = () => {
    const updatedOrders = Array(count).fill(0).map(() => ({
      ...sampleOrder,
      status: status
    }));
    setOrders(updatedOrders);
  };

  const preparePrint = () => {
    window.print();
  };

  useEffect(() => {
    generateLabels();
  }, [count, status]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f7fa] to-[#c3cfe2] text-[#2c3e50] p-5">
      <Head>
        <title>Professional Shipping Labels</title>
        <meta name="description" content="Generate high-quality 76mm x 130mm thermal labels with dual logos" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="no-print container max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <header className="bg-gradient-to-br from-[#2c3e50] to-[#4a6491] text-white p-6 text-center relative overflow-hidden">
          <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] rotate-[30deg]"></div>
          <h1 className="text-3xl font-bold tracking-wide relative">Professional Shipping Labels</h1>
          <div className="text-lg opacity-90 mt-2 font-light relative">
            Generate high-quality 76mm x 130mm thermal labels with dual logos
          </div>
        </header>
        
        <div className="p-6 flex flex-col md:flex-row gap-6">
          <div className="flex-1 bg-[#f8f9fa] p-6 rounded-xl border border-[#e0e0e0]">
            <h2 className="mb-5 text-[#2c3e50] text-2xl pb-3 border-b-2 border-[#3498db] font-semibold">
              Label Preview <span className="inline-block py-1 px-2 rounded text-xs font-bold mr-2 bg-[#3498db] text-white">Dual Logos</span><span className="inline-block py-1 px-2 rounded text-xs font-bold bg-[#27ae60] text-white">Print Fixed</span>
            </h2>
            <div className="bg-white p-5 rounded-xl shadow-md flex flex-wrap gap-5 justify-center min-h-[450px] items-start">
              {orders.map((order, index) => {
                const totalItems = order.orderItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
                
                return (
                  <div key={index} className="shipping-label w-[76mm] h-[130mm] p-[2mm] text-[9px] leading-[1.1] font-mono box-border overflow-hidden flex flex-col gap-[1mm] bg-white shadow-md m-2.5 border border-[#ccc] relative">
                    <div className="label-header flex justify-between items-center border-b border-black pb-[1mm]">
                      <div className="logo-container flex justify-between items-center w-full">
                        <div className="logo w-[20mm] h-[10mm] flex items-center justify-center font-bold text-[8px] bg-[#2c3e50] text-white p-[0.5mm]">COMPANY LOGO</div>
                        <div className="company-name font-bold text-[11px] text-center flex-grow px-[2mm] text-[#2c3e50]">{company}</div>
                        <div className="logo logo-right w-[20mm] h-[10mm] flex items-center justify-center font-bold text-[8px] bg-[#3498db] text-white p-[0.5mm]">PARTNER LOGO</div>
                      </div>
                    </div>

                    <div className="order-info flex justify-between">
                      <div className="info-left w-[60%]">
                        <div className="font-bold text-[10px] mb-[0.5mm] text-[#2c3e50]">
                          ORDER: {String(order.id).slice(-8)}
                        </div>
                        <div className="info-grid grid grid-cols-2 gap-[0.5mm]">
                          <div><span className="font-bold text-[#2c3e50]">From:</span> {order.originWarehouseName.substring(0, 12)}</div>
                          <div><span className="font-bold text-[#2c3e50]">To:</span> {order.destinationWarehouseName.substring(0, 12)}</div>
                          <div><span className="font-bold text-[#2c3e50]">Customer:</span> {order.customerName.substring(0, 10)}</div>
                          <div><span className="font-bold text-[#2c3e50]">Phone:</span> {order.customerPhone.substring(0, 10)}</div>
                          <div><span className="font-bold text-[#2c3e50]">Date:</span> {formatDate(order.createdAt)}</div>
                          <div><span className="font-bold text-[#2c3e50]">Items:</span> {totalItems}</div>
                        </div>
                      </div>

                      <div className="qr-section w-[40%] flex flex-col items-center justify-center">
                        <div className="qr-code w-[25mm] h-[25mm] bg-[#f0f0f0] flex items-center justify-center text-[7px] text-center border border-[#ccc]">
                          QR CODE<br />SCAN HERE
                        </div>
                        <div className="text-[7px] text-center mt-[0.5mm] font-bold">
                          SCAN FOR DETAILS
                        </div>
                      </div>
                    </div>

                    <div className="address-section border-t border-b border-dashed border-black py-[1mm]">
                      <div className="font-bold mb-[0.5mm] text-[#2c3e50]">DELIVER TO:</div>
                      <div className="font-bold text-[10px]">{order.recipientName}</div>
                      <div className="text-[8px] leading-[1.2]">
                        {order.destinationAddress.split(',').map((line, index) => (
                          <div key={index}>{line.trim()}</div>
                        )).slice(0, 3)}
                      </div>
                    </div>

                    <div className="items-section flex-1 flex flex-col">
                      <div className="items-header font-bold text-center border-b border-black mb-[1mm] text-[#2c3e50] bg-[#f8f9fa] py-[1mm]">
                        ITEMS SUMMARY
                      </div>
                      <div className="flex-1">
                        {order.orderItems.slice(0, 3).map(item => (
                          <div key={item.id} className="item-row flex justify-between mb-[0.5mm] py-[0.5mm]">
                            <span className="max-w-[60%]">
                              {item.packageName.substring(0, 18)}
                              {item.packageName.length > 18 ? '...' : ''}
                            </span>
                            <span className="font-bold text-[#2c3e50]">
                              {item.pricingMethod === "WEIGHT_BASED" ? `${item.weight}kg` : ''}
                              {item.pricingMethod === "ITEM_COUNT_BASED" ? `${item.quantity}pcs` : ''}
                              {item.pricingMethod === "VOLUME_BASED" ? `${item.volume}cm³` : ''}
                              : ${item.totalAmount}
                            </span>
                          </div>
                        ))}
                        {order.orderItems.length > 3 && (
                          <div className="text-center text-[8px] italic">
                            +{order.orderItems.length - 3} more items
                          </div>
                        )}
                      </div>
                      
                      <div className="total-section flex justify-between font-bold border-t-2 border-black pt-[1mm] text-[10px] bg-[#2c3e50] text-white py-[1mm] px-[1mm] mt-auto">
                        <span>TOTAL AMOUNT:</span>
                        <span>${order.totalAmount.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="label-footer flex justify-between items-center border-t border-black pt-[1mm] text-[7px]">
                      <div>{company}</div>
                      <div className="status-badge bg-[#27ae60] text-white py-[0.5mm] px-[1mm] rounded-[1mm] font-bold">{order.status}</div>
                      <div>{deliveryCompany}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="print-info bg-[#fff8e1] p-4 rounded-lg mt-4 border-l-4 border-[#ffc107] text-sm">
              <strong>Printing Tip:</strong> For best results, select "Actual Size" or "100% Scale" in your printer dialog to avoid cropping issues.
            </div>
            
            <div className="instructions bg-[#e8f4fc] p-5 rounded-xl mt-6 border-l-5 border-[#3498db]">
              <h3 className="text-[#2c3e50] mb-4 text-lg flex items-center">
                <span className="mr-2">ℹ️</span> Printing Instructions
              </h3>
              <ul className="pl-6">
                <li className="mb-2.5 leading-relaxed">Use 76mm x 130mm thermal paper for best results</li>
                <li className="mb-2.5 leading-relaxed">Click "Print Labels" when ready to print</li>
                <li className="mb-2.5 leading-relaxed">Ensure your printer is set to thermal label size</li>
                <li className="mb-2.5 leading-relaxed">Check printer settings for appropriate margin configuration</li>
                <li className="mb-2.5 leading-relaxed">In print dialog, select "Save as PDF" to test before printing on paper</li>
                <li className="mb-2.5 leading-relaxed">For multiple copies, use the "Number of Labels" option above</li>
              </ul>
            </div>
          </div>
          
          <div className="w-80 bg-white p-6 rounded-xl border border-[#e0e0e0] shadow-sm">
            <h2 className="mb-5 text-[#2c3e50] text-2xl pb-3 border-b-2 border-[#3498db] font-semibold">Configuration</h2>
            
            <div className="form-group mb-5">
              <label htmlFor="company" className="block mb-2 font-semibold text-[#2c3e50]">Your Company</label>
              <input 
                type="text" 
                id="company" 
                className="w-full p-3 border border-[#ddd] rounded-lg text-base transition-colors focus:border-[#3498db] focus:outline-none focus:ring-3 focus:ring-[rgba(52,152,219,0.2)]"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>
            
            <div className="form-group mb-5">
              <label htmlFor="delivery-company" className="block mb-2 font-semibold text-[#2c3e50]">Delivery Company</label>
              <input 
                type="text" 
                id="delivery-company" 
                className="w-full p-3 border border-[#ddd] rounded-lg text-base transition-colors focus:border-[#3498db] focus:outline-none focus:ring-3 focus:ring-[rgba(52,152,219,0.2)]"
                value={deliveryCompany}
                onChange={(e) => setDeliveryCompany(e.target.value)}
              />
            </div>
            
            <div className="form-group mb-5">
              <label htmlFor="status" className="block mb-2 font-semibold text-[#2c3e50]">Order Status</label>
              <select 
                id="status" 
                className="w-full p-3 border border-[#ddd] rounded-lg text-base transition-colors focus:border-[#3498db] focus:outline-none focus:ring-3 focus:ring-[rgba(52,152,219,0.2)]"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="PENDING">PENDING</option>
                <option value="IN_TRANSIT">IN_TRANSIT</option>
                <option value="DELIVERED">DELIVERED</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>
            </div>
            
            <div className="label-count flex items-center gap-3 mt-5">
              <label htmlFor="count" className="font-semibold text-[#2c3e50]">Number of Labels</label>
              <input 
                type="number" 
                id="count" 
                className="w-16 p-2 border border-[#ddd] rounded-lg text-base"
                value={count}
                min={1}
                max={10}
                onChange={(e) => setCount(parseInt(e.target.value))}
              />
            </div>
            
            <button 
              className="print-button w-full p-3.5 bg-[#27ae60] text-white border-none rounded-lg cursor-pointer text-base font-semibold mt-4 transition-all shadow-md hover:bg-[#219653] hover:-translate-y-0.5 hover:shadow-lg"
              onClick={preparePrint}
            >
              Print Labels
            </button>
            <button 
              className="w-full p-3.5 bg-[#3498db] text-white border-none rounded-lg cursor-pointer text-base font-semibold mt-4 transition-all shadow-md hover:bg-[#2980b9] hover:-translate-y-0.5 hover:shadow-lg"
              onClick={generateLabels}
            >
              Refresh Preview
            </button>
          </div>
        </div>
        
        <footer className="text-center p-6 text-[#7f8c8d] text-sm border-t border-[#eee] bg-[#f9f9f9]">
          <p>Professional Label Generator &copy; 2023 | Designed for 76mm x 130mm thermal paper</p>
        </footer>
      </div>

      {/* Print container (hidden until printing) */}
      <div className="print-container hidden">
        {orders.map((order, index) => {
          const totalItems = order.orderItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
          
          return (
            <div key={index} className="print-label">
              <div className="label-hexader">
                <div className="logo-container">
                  <div className="logo">COMPANY LOGO</div>
                  <div className="company-name">{company}</div>
                  <div className="logo logo-right">PARTNER LOGO</div>
                </div>
              </div>

              <div className="order-info">
                <div className="info-left">
                  <div className="font-bold text-[10px] mb-[0.5mm] text-[#2c3e50]">
                    ORDER: {String(order.id).slice(-8)}
                  </div>
                  <div className="info-grid">
                    <div><span className="font-bold text-[#2c3e50]">From:</span> {order.originWarehouseName.substring(0, 12)}</div>
                    <div><span className="font-bold text-[#2c3e50]">To:</span> {order.destinationWarehouseName.substring(0, 12)}</div>
                    <div><span className="font-bold text-[#2c3e50]">Customer:</span> {order.customerName.substring(0, 10)}</div>
                    <div><span className="font-bold text-[#2c3e50]">Phone:</span> {order.customerPhone.substring(0, 10)}</div>
                    <div><span className="font-bold text-[#2c3e50]">Date:</span> {formatDate(order.createdAt)}</div>
                    <div><span className="font-bold text-[#2c3e50]">Items:</span> {totalItems}</div>
                  </div>
                </div>

                <div className="qr-section">
                  <div className="qr-code">
                    QR CODE<br />SCAN HERE
                  </div>
                  <div className="text-[7px] text-center mt-[0.5mm] font-bold">
                    SCAN FOR DETAILS
                  </div>
                </div>
              </div>

              <div className="address-section">
                <div className="font-bold mb-[0.5mm] text-[#2c3e50]">DELIVER TO:</div>
                <div className="font-bold text-[10px]">{order.recipientName}</div>
                <div className="text-[8px] leading-[1.2]">
                  {order.destinationAddress.split(',').map((line, index) => (
                    <div key={index}>{line.trim()}</div>
                  )).slice(0, 3)}
                </div>
              </div>

              <div className="items-section">
                <div className="items-header">ITEMS SUMMARY</div>
                <div className="flex-1">
                  {order.orderItems.slice(0, 3).map(item => (
                    <div key={item.id} className="item-row">
                      <span className="max-w-[60%]">
                        {item.packageName.substring(0, 18)}
                        {item.packageName.length > 18 ? '...' : ''}
                      </span>
                      <span className="font-bold text-[#2c3e50]">
                        {item.pricingMethod === "WEIGHT_BASED" ? `${item.weight}kg` : ''}
                        {item.pricingMethod === "ITEM_COUNT_BASED" ? `${item.quantity}pcs` : ''}
                        {item.pricingMethod === "VOLUME_BASED" ? `${item.volume}cm³` : ''}
                        : ${item.totalAmount}
                      </span>
                    </div>
                  ))}
                  {order.orderItems.length > 3 && (
                    <div className="text-center text-[8px] italic">
                      +{order.orderItems.length - 3} more items
                    </div>
                  )}
                </div>
                
                <div className="total-section">
                  <span>TOTAL AMOUNT:</span>
                  <span>${order.totalAmount.toLocaleString()}</span>
                </div>
              </div>

              <div className="label-footer">
                <div>{company}</div>
                <div className="status-badge">{order.status}</div>
                <div>{deliveryCompany}</div>
              </div>
            </div>
          );
        })}
      </div>

      <style jsx global>{`
        @media print {
          body, html {
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
          }
          
          body * {
            visibility: hidden;
            margin: 0;
            padding: 0;
          }
          
          .print-container, 
          .print-container * {
            visibility: visible;
          }
          
          .print-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: auto;
            margin: 0;
            padding: 0;
            display: block !important;
            background: white;
          }
          
          .print-label {
            width: 76mm !important;
            height: 130mm !important;
            margin: 0 !important;
            padding: 2mm !important;
            page-break-after: always !important;
            page-break-inside: avoid !important;
            font-size: 9px !important;
            line-height: 1.1 !important;
            font-family: 'Courier New', monospace !important;
            box-sizing: border-box !important;
            overflow: hidden !important;
            display: flex !important;
            flex-direction: column !important;
            gap: 1mm !important;
            break-inside: avoid !important;
            border: 1px solid #000 !important;
          }
          
          .no-print, .no-print * {
            display: none !important;
          }
          
          @page {
            size: 76mm 130mm;
            margin: 0 !important;
            padding: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}