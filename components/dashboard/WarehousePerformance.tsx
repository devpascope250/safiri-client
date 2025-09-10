import { BuildingOfficeIcon, ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/outline';

const warehouses = [
  {
    id: 1,
    name: 'Kigali Main Warehouse',
    location: 'Kigali, Rwanda',
    throughput: 450,
    efficiency: 92,
    trend: 'up',
    packages: 2450
  },
  {
    id: 2,
    name: 'Musanze Distribution',
    location: 'Musanze, Rwanda',
    throughput: 320,
    efficiency: 88,
    trend: 'up',
    packages: 1820
  },
  {
    id: 3,
    name: 'Huye Logistics Center',
    location: 'Huye, Rwanda',
    throughput: 280,
    efficiency: 85,
    trend: 'down',
    packages: 1560
  },
  {
    id: 4,
    name: 'Rubavu Cross-border',
    location: 'Rubavu, Rwanda',
    throughput: 190,
    efficiency: 91,
    trend: 'up',
    packages: 980
  }
];

export default function WarehousePerformance() {
  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-lg">
      <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Warehouse Performance</h3>
        <p className="mt-1 max-w-2xl text-sm text-gray-500">Key metrics across all warehouse locations</p>
      </div>
      <div className="bg-white shadow overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {warehouses.map((warehouse) => (
            <li key={warehouse.id} className="px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-indigo-100 rounded-md p-2">
                    <BuildingOfficeIcon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-sm font-medium text-gray-900">{warehouse.name}</h4>
                    <p className="text-sm text-gray-500">{warehouse.location}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-900">{warehouse.throughput}/day</p>
                    <p className="text-xs text-gray-500">Throughput</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center">
                      <p className="text-sm font-medium text-gray-900">{warehouse.efficiency}%</p>
                      {warehouse.trend === 'up' ? (
                        <ArrowTrendingUpIcon className="ml-1 h-4 w-4 text-green-500" />
                      ) : (
                        <ArrowTrendingDownIcon className="ml-1 h-4 w-4 text-red-500" />
                      )}
                    </div>
                    <p className="text-xs text-gray-500">Efficiency</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-900">{warehouse.packages}</p>
                    <p className="text-xs text-gray-500">Total Packages</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}