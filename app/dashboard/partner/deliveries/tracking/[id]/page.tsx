'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useApi } from '@/lib/hooks/api-hooks';
import { myRoutes } from '@/utils/routes';
// Define status types
type OrderStatus = 
  | 'PENDING'
  | 'ASSIGNED'
  | 'PICKED_UP'
  | 'IN_TRANSIT'
  | 'AT_WAREHOUSE'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'FAILED'
  | 'RETURNED';

interface Delivery {
  id: string;
  orderId: string;
  deliveryNumber: string;
  createdAt: string;
  deliveryType: string;
  originWarehouseName: string;
  destinationWarehouseName: string;
  recipientName: string;
  status: OrderStatus;
}

// Status configuration
const statusConfig: Record<OrderStatus, { color: string; icon: string; description: string }> = {
  PENDING: { 
    color: 'bg-gray-400', 
    icon: '⏳',
    description: 'Order received, awaiting processing' 
  },
  ASSIGNED: { 
    color: 'bg-blue-400', 
    icon: '👤',
    description: 'Driver assigned to your order' 
  },
  PICKED_UP: { 
    color: 'bg-purple-400', 
    icon: '📦',
    description: 'Driver has picked up your package' 
  },
  IN_TRANSIT: { 
    color: 'bg-yellow-400', 
    icon: '🚚',
    description: 'Package is on the way' 
  },
  AT_WAREHOUSE: { 
    color: 'bg-indigo-400', 
    icon: '🏭',
    description: 'Package at intermediate warehouse' 
  },
  OUT_FOR_DELIVERY: { 
    color: 'bg-orange-400', 
    icon: '🛵',
    description: 'Package out for final delivery' 
  },
  DELIVERED: { 
    color: 'bg-green-400', 
    icon: '✅',
    description: 'Package successfully delivered' 
  },
  FAILED: { 
    color: 'bg-red-400', 
    icon: '❌',
    description: 'Delivery attempt failed' 
  },
  RETURNED: { 
    color: 'bg-pink-400', 
    icon: '↩️',
    description: 'Package returned to sender' 
  }
};

const statusOrder: OrderStatus[] = [
  'PENDING',
  'ASSIGNED',
  'PICKED_UP',
  'IN_TRANSIT',
  'AT_WAREHOUSE',
  'OUT_FOR_DELIVERY',
  'DELIVERED'
];

const TrackingPage: React.FC = () => {
  const router = useRouter();
  const deliveryId = useParams()?.id;

  const { useApiQuery, queryClient } = useApi();
  const { data: deliveryData, isLoading: loading } = useApiQuery<Delivery[]>(['single_delivery'],`${myRoutes.get.delivery.get_single_delivery}/${deliveryId}`);
  const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null);
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  useEffect(() =>{
    queryClient.invalidateQueries({queryKey: ['single_delivery']});
    setSelectedDelivery(deliveryData?.[0] || null);

  }, [deliveryData, router])

  const handleTrackOnMap = (deliveryId: string) => {
window.location.href = `/dashboard/partner/deliveries/tracking/${deliveryId}/map`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (deliveryData?.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">No Deliveries Found</h1>
          <p className="text-gray-600">You don't have any deliveries to track at this time.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Track Your Deliveries</h1>
        
        {/* Delivery List */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Your Active Deliveries</h2>
          <div className="space-y-4">
            {deliveryData?.map((delivery) => (
              <div 
                key={delivery.id}
                className={`bg-white p-4 rounded-lg shadow cursor-pointer transition ${
                  selectedDelivery?.id === delivery.id ? 'ring-2 ring-blue-500' : 'hover:shadow-md'
                }`}
                onClick={() => setSelectedDelivery(delivery)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium text-gray-800">
                      Delivery #{delivery.deliveryNumber.split('-')[1]}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {delivery.deliveryType.replace(/_/g, ' ')} • {delivery.recipientName}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    statusConfig[delivery.status].color
                  } text-white`}>
                    {delivery.status.replace(/_/g, ' ')}
                  </span>
                </div>
                <div className="mt-2 flex justify-between items-center">
                  <p className="text-sm text-gray-500">
                    {delivery.originWarehouseName} → {delivery.destinationWarehouseName}
                  </p>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTrackOnMap(delivery.id);
                    }}
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
                  >
                    Track on Map
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Delivery Details */}
        {selectedDelivery && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-6 border-b">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Delivery #{selectedDelivery.deliveryNumber.split('-')[1]}
                  </h2>
                  <p className="text-gray-500">
                    Created: {formatDate(selectedDelivery.createdAt)}
                  </p>
                </div>
                <button 
                  onClick={() => handleTrackOnMap(selectedDelivery.id)}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition flex items-center"
                >
                  <span className="mr-2">🗺️</span> Track on Map
                </button>
              </div>
            </div>

            <div className="p-6 border-b">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Recipient</h3>
                  <p className="text-gray-800">{selectedDelivery.recipientName}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Delivery Type</h3>
                  <p className="text-gray-800">
                    {selectedDelivery.deliveryType.replace(/_/g, ' ')}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Origin</h3>
                  <p className="text-gray-800">{selectedDelivery.originWarehouseName}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Destination</h3>
                  <p className="text-gray-800">{selectedDelivery.destinationWarehouseName}</p>
                </div>
              </div>
            </div>

            {/* Status Tracker */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Delivery Progress</h3>
              <div className="relative">
                {/* Progress bar */}
                <div className="absolute left-4 top-4 h-full w-1 bg-gray-200">
                  <div 
                    className={`absolute left-0 top-0 w-1 ${
                      statusConfig[selectedDelivery.status].color
                    }`}
                    style={{ 
                      height: `${(statusOrder.indexOf(selectedDelivery.status) / (statusOrder.length - 1)) * 100}%`,
                      transition: 'height 0.5s ease'
                    }}
                  ></div>
                </div>

                {/* Status steps */}
                <div className="space-y-8 pl-12">
                  {statusOrder.map((status, index) => {
                    const isCompleted = index < statusOrder.indexOf(selectedDelivery.status);
                    const isCurrent = index === statusOrder.indexOf(selectedDelivery.status);
                    const isFuture = index > statusOrder.indexOf(selectedDelivery.status);

                    return (
                      <div key={status} className="relative">
                        <div className={`absolute -left-12 top-0 w-8 h-8 rounded-full flex items-center justify-center ${
                          isCurrent ? statusConfig[status].color :
                          isCompleted ? statusConfig[status].color : 'bg-gray-200'
                        }`}>
                          {isCompleted ? (
                            <span className="text-white">✓</span>
                          ) : (
                            <span className={`${
                              isCurrent ? 'text-white' : 'text-gray-500'
                            }`}>
                              {statusConfig[status].icon}
                            </span>
                          )}
                        </div>
                        <div className={`ml-4 ${isFuture ? 'opacity-50' : ''}`}>
                          <h3 className={`font-medium ${
                            isCurrent ? 'text-blue-600' : isCompleted ? 'text-gray-800' : 'text-gray-500'
                          }`}>
                            {status.replace(/_/g, ' ')}
                          </h3>
                          <p className="text-sm text-gray-500 mt-1">
                            {statusConfig[status].description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackingPage;