import { TruckIcon, CalendarIcon, MapPinIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

const shipments = [
  {
    id: 'SH-789456',
    origin: 'New York, NY',
    destination: 'Los Angeles, CA',
    status: 'In Transit',
    estimatedDelivery: 'May 25, 2023',
    carrier: 'FedEx Ground'
  },
  {
    id: 'SH-123456',
    origin: 'Chicago, IL',
    destination: 'Miami, FL',
    status: 'Delivered',
    estimatedDelivery: 'May 20, 2023',
    carrier: 'UPS'
  },
  {
    id: 'SH-654321',
    origin: 'Seattle, WA',
    destination: 'Boston, MA',
    status: 'Processing',
    estimatedDelivery: 'May 28, 2023',
    carrier: 'DHL'
  },
  {
    id: 'SH-987654',
    origin: 'Houston, TX',
    destination: 'Denver, CO',
    status: 'Delayed',
    estimatedDelivery: 'May 22, 2023',
    carrier: 'USPS'
  },
];

function StatusPill({ status }: { status: string }) {
  const statusColors = {
    'In Transit': 'bg-blue-100 text-blue-800',
    'Delivered': 'bg-green-100 text-green-800',
    'Processing': 'bg-yellow-100 text-yellow-800',
    'Delayed': 'bg-red-100 text-red-800',
  };

  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[status as keyof typeof statusColors]}`}>
      {status}
    </span>
  );
}

export default function RecentShipments() {
  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-lg">
      <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Shipments</h3>
      </div>
      <div className="bg-white overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {shipments.map((shipment) => (
            <li key={shipment.id}>
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-indigo-600 truncate">
                    {shipment.id}
                  </p>
                  <div className="ml-2 flex-shrink-0 flex">
                    <StatusPill status={shipment.status} />
                  </div>
                </div>
                <div className="mt-2 sm:flex sm:justify-between">
                  <div className="sm:flex">
                    <p className="flex items-center text-sm text-gray-500">
                      <TruckIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                      {shipment.carrier}
                    </p>
                    <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                      <MapPinIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                      {shipment.origin} → {shipment.destination}
                    </p>
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                    <CalendarIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                    <p>
                      Est. delivery: <time dateTime="2023-05-25">{shipment.estimatedDelivery}</time>
                    </p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-gray-50 px-4 py-4 sm:px-6 text-right">
        <Link
          href="/dashboard/shipments"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
        >
          View all shipments
        </Link>
      </div>
    </div>
  );
}