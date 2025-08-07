'use client';

import React, { useState } from 'react';
import Head from 'next/head';
import LabelPreview from '@/components/LabelPreview';
import PrintableLabel from '@/components/PrintableLabel';

interface OrderItem {
  id: string;
  packageName: string;
  quantity: number;
  unitPrice: string;
}

interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  deliveryType: string;
  destinationWarehouse: string;
  orderItems: OrderItem[];
  originWarehouse: string;
  paymentStatus: string;
  qrCode: string;
  recipientName: string;
  status: string;
  totalAmount: string;
}

const OrdersLabelsPage: React.FC = () => {
  const [showPreview, setShowPreview] = useState(false);
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [isPrinting, setIsPrinting] = useState(false);

  // Sample data - replace with your actual data fetching logic
  const orders: Order[] = [
    {
      id: "149a4090-258c-4b3d-bd55-8db3a3d34876",
      createdAt: "2025-07-05T15:11:45.614Z",
      customerName: "Chrispothe",
      customerPhone: "0785858945",
      deliveryType: "DOOR_TO_DOOR",
      destinationWarehouse: "gicumbi",
      orderItems: [
        {
          id: "806666a2-cfc1-46c2-9e02-d5660186e2ce",
          packageName: "ibirayi",
          quantity: 300,
          unitPrice: "29999"
        }
      ],
      originWarehouse: "gatebe",
      paymentStatus: "PAID",
      qrCode: "ORDER-QR-eab62a17-73f4-4d91-adb1-1b753299cd051",
      recipientName: "Kamili",
      status: "DELIVERED",
      totalAmount: "29999"
    },
    // add more five
    {
      id: "149a4090-258c-4b3d-bd55-640073383",
      createdAt: "2025-07-05T15:11:45.614Z",
      customerName: "Eric",
      customerPhone: "078585839",
      deliveryType: "DOOR_TO_DOOR",
      destinationWarehouse: "Musanze",
      orderItems:[
        {
          id: "806666a2-cfc1-46c2-9e02-d5660186e2ce",
          packageName: "breads",
          quantity: 0,
          unitPrice: "600"
        }
      ],
      originWarehouse: "Kigali",
      paymentStatus: "PAID",
      qrCode: "ORDER-QR-eab62a17-73f4-4d91-adb1-1b75329cd051",
      recipientName: "Kamili",
      status: "DELIVERED",
      totalAmount: "500"
    },
    {
      id: "149a4090-258c-4b3d-bd55-6473380963",
      createdAt: "2025-07-05T15:11:45.614Z",
      customerName: "Eric",
      customerPhone: "078585839",
      deliveryType: "DOOR_TO_DOOR",
      destinationWarehouse: "Musanze",
      orderItems:[
        {
          id: "806666a2-cfc1-46c2-9e02-d5660186e2ce",
          packageName: "breads",
          quantity: 0,
          unitPrice: "600"
        }
      ],
      originWarehouse: "Kigali",
      paymentStatus: "PAID",
      qrCode: "ORDER-QR-eab62a17-73f4-4d91-adb1-1b75329cd009951",
      recipientName: "Kamili",
      status: "DELIVERED",
      totalAmount: "500"
    },
    {
      id: "149a4090-258c-4b3d-bd55-6473383bbui",
      createdAt: "2025-07-05T15:11:45.614Z",
      customerName: "Eric",
      customerPhone: "078585839",
      deliveryType: "DOOR_TO_DOOR",
      destinationWarehouse: "Musanze",
      orderItems:[
        {
          id: "806666a2-cfc1-46c2-9e02-d5660186e2ce",
          packageName: "breads",
          quantity: 0,
          unitPrice: "600"
        }
      ],
      originWarehouse: "Kigali",
      paymentStatus: "PAID",
      qrCode: "ORDER-QR-eab62a17-73f4-4d91-adb1-1b75329cd051",
      recipientName: "Kamili",
      status: "DELIVERED",
      totalAmount: "500"
    },
    {
      id: "149a4090-258c-4b3d-bd55-647338379ng",
      createdAt: "2025-07-05T15:11:45.614Z",
      customerName: "Eric",
      customerPhone: "078585839",
      deliveryType: "DOOR_TO_DOOR",
      destinationWarehouse: "Musanze",
      orderItems:[
        {
          id: "806666a2-cfc1-46c2-9e02-d5660186e2ce",
          packageName: "breads",
          quantity: 0,
          unitPrice: "600"
        }
      ],
      originWarehouse: "Kigali",
      paymentStatus: "PAID",
      qrCode: "ORDER-QR-eab62a17-73f4-4d91-adb1-1b75329cd051",
      recipientName: "Kamili",
      status: "DELIVERED",
      totalAmount: "500"
    },
    {
      id: "149a4090-258c-4b3d-bd55-647338309hh",
      createdAt: "2025-07-05T15:11:45.614Z",
      customerName: "Eric",
      customerPhone: "078585839",
      deliveryType: "DOOR_TO_DOOR",
      destinationWarehouse: "Musanze",
      orderItems:[
        {
          id: "806666a2-cfc1-46c2-9e02-d5660186e2ce",
          packageName: "breads",
          quantity: 0,
          unitPrice: "600"
        }
      ],
      originWarehouse: "Kigali",
      paymentStatus: "PAID",
      qrCode: "ORDER-QR-eab62a17-73f4-4d91-adb1-1b75329cd051",
      recipientName: "Kamili",
      status: "DELIVERED",
      totalAmount: "500"
    }
   
  ];

  const toggleOrderSelection = (orderId: string) => {
    setSelectedOrders(prev => 
      prev.includes(orderId) 
        ? prev.filter(id => id !== orderId) 
        : [...prev, orderId]
    );
  };

 const handlePrint = (orderIds: string[]) => {
  setSelectedOrders(orderIds);
  setIsPrinting(true);

  // Wait for React to render it
  setTimeout(() => {
    window.print();
    setIsPrinting(false);
  }, 500);
};


  return (
    <div className="container mx-auto p-4">
      <Head>
        <title>Order Labels</title>
        <link rel="stylesheet" href="/styles/print.css" />
      </Head>

      <h1 className="text-2xl font-bold mb-6">Order Labels</h1>

      <div className="mb-6">
        <button
          onClick={() => setShowPreview(true)}
          disabled={selectedOrders.length === 0}
          className={`px-4 py-2 rounded mr-4 ${selectedOrders.length === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600 text-white'}`}
        >
          Preview Selected ({selectedOrders.length})
        </button>
        <button
          onClick={() => handlePrint(selectedOrders)}
          disabled={selectedOrders.length === 0}
          className={`px-4 py-2 rounded ${selectedOrders.length === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600 text-white'}`}
        >
          Print Selected ({selectedOrders.length})
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-2 px-4 border">Select</th>
              <th className="py-2 px-4 border">Order ID</th>
              <th className="py-2 px-4 border">Customer</th>
              <th className="py-2 px-4 border">Items</th>
              <th className="py-2 px-4 border">From</th>
              <th className="py-2 px-4 border">To</th>
              <th className="py-2 px-4 border">Status</th>
              <th className="py-2 px-4 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="py-2 px-4 border text-center">
                  <input
                    type="checkbox"
                    checked={selectedOrders.includes(order.id)}
                    onChange={() => toggleOrderSelection(order.id)}
                    className="h-4 w-4"
                  />
                </td>
                <td className="py-2 px-4 border">{order.id.slice(0, 8)}...</td>
                <td className="py-2 px-4 border">{order.customerName}</td>
                <td className="py-2 px-4 border">
                  {order.orderItems.map(item => item.packageName).join(', ')}
                </td>
                <td className="py-2 px-4 border">{order.originWarehouse}</td>
                <td className="py-2 px-4 border">{order.destinationWarehouse}</td>
                <td className="py-2 px-4 border">{order.status}</td>
                <td className="py-2 px-4 border">
                  <button
                    onClick={() => {
                      setSelectedOrders([order.id]);
                      setShowPreview(true);
                    }}
                    className="text-blue-500 hover:text-blue-700 mr-2"
                  >
                    Preview
                  </button>
                  <button
                    onClick={() => handlePrint([order.id])}
                    className="text-green-500 hover:text-green-700"
                  >
                    Print
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
{/* 
      {showPreview && (
        <LabelPreview
  orders={orders.filter(order => selectedOrders.includes(order.id))}
  onPrint={handlePrint}
  onClose={() => setShowPreview(false)}
  websiteName="MyShop.com"
  deliveryCompany="QuickShip Logistics"
/>
      )} */}

      {isPrinting && (
  <div className="print-container">
    {/* {selectedOrders.map(orderId => {
      const order = orders.find(o => o.id === orderId);
      return order ? (
        <PrintableLabel
          key={orderId}
          order={order}
          websiteName="MyShop.com"
          deliveryCompany="QuickShip Logistics"
        />
      ) : null;
    })} */}
  </div>
)}
    </div>
  );
};

export default OrdersLabelsPage;