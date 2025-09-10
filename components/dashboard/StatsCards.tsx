'use client';

import { ArrowUpIcon, ArrowDownIcon, TruckIcon, CurrencyDollarIcon, CubeIcon, UserGroupIcon } from '@heroicons/react/20/solid';
import { useApi } from '@/lib/hooks/api-hooks';
import { myRoutes } from '@/utils/routes';
import { useAuth } from '@/context/AuthContext';

interface StatsCardsProps {
  timeRange: '7d' | '30d' | '12w'; 
}

export default function StatsCards({ timeRange }: StatsCardsProps) {
const { useApiQuery } = useApi();
const { user} = useAuth();

const { data: totalOrders } = useApiQuery(['total-orders'],user?.userType === "PARTNER_ADMIN" ? myRoutes.get.orders.total_orders : myRoutes.get.orders.total_orders);
const { data: totalRevenues } = useApiQuery<{_sum: {totalAmount: string}}>(['total-revenues'], user?.userType === "PARTNER_ADMIN" ? myRoutes.get.orders.total_revenues_partner : myRoutes.get.orders.total_revenues);
const { data:avgDeliveries } = useApiQuery<{averageDelivered: string}>(['avg-deliveries'],user?.userType === "PARTNER_ADMIN" ? myRoutes.get.orders.avg_deliveries_partner : myRoutes.get.orders.avg_deliveries);

const stats = [
  { 
    id: 1,
    name: 'Total Orders', 
    stat:  totalOrders ?? 0, 
    // change: '12%', 
    changeType: 'increase',
    icon: TruckIcon,
    color: 'bg-indigo-500'
  },
  { 
    id: 2,
    name: 'Revenue', 
    stat: 'RF'+(totalRevenues?._sum.totalAmount ?? 0),
    // change: '8.2%', 
    changeType: 'increase',
    icon: CurrencyDollarIcon,
    color: 'bg-green-500'
  },
  { 
    id: 3,
    name: 'Avg. Package Value', 
    stat: avgDeliveries?.averageDelivered ?? 0, 
    // change: '2.1%', 
    changeType: 'increase',
    icon: CubeIcon,
    color: 'bg-blue-500'
  },
  // { 
  //   id: 4,
  //   name: 'Active Clients', 
  //   stat: '89', 
  //   change: '3.4%', 
  //   changeType: 'increase',
  //   icon: UserGroupIcon,
  //   color: 'bg-purple-500'
  // },
];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((item) => (
        <div key={item.id} className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className={`flex-shrink-0 rounded-md p-3 ${item.color}`}>
                <item.icon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dt className="text-sm font-medium text-gray-500 truncate">{item.name}</dt>
                <dd className="flex items-baseline">
                  <div className="text-2xl font-semibold text-gray-900">{item.stat as string}</div>
                  <div
                    className={`ml-2 flex items-baseline text-sm font-semibold ${
                      item.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {item.changeType === 'increase' ? (
                      <ArrowUpIcon className="self-center flex-shrink-0 h-5 w-5 text-green-500" />
                    ) : (
                      <ArrowDownIcon className="self-center flex-shrink-0 h-5 w-5 text-red-500" />
                    )}
                    <span className="sr-only">
                      {item.changeType === 'increase' ? 'Increased' : 'Decreased'} by
                    </span>
                    {/* {item.change} */}
                  </div>
                </dd>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-4 py-4 sm:px-6">
            <div className="text-sm">
              <span className="text-gray-500">Last {timeRange}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}