import { BellIcon, CheckCircleIcon, CurrencyDollarIcon, TruckIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

const activityItems = [
  {
    id: 1,
    type: 'shipment',
    person: 'Michael Foster',
    action: 'created',
    target: 'SH-789456',
    date: '1h ago',
    dateTime: '2023-05-23T10:32'
  },
  {
    id: 2,
    type: 'delivery',
    person: 'System',
    action: 'completed',
    target: 'SH-123456',
    date: '3h ago',
    dateTime: '2023-05-23T08:11'
  },
  {
    id: 3,
    type: 'shipment',
    person: 'Leslie Alexander',
    action: 'updated',
    target: 'SH-654321',
    date: '7h ago',
    dateTime: '2023-05-23T04:27'
  },
  {
    id: 4,
    type: 'payment',
    person: 'System',
    action: 'processed',
    target: 'INV-7890',
    date: '1d ago',
    dateTime: '2023-05-22T11:45'
  },
];

function ActivityIcon({ type }: { type: string }) {
  switch (type) {
    case 'shipment':
      return <TruckIcon className="h-5 w-5 text-gray-400" />;
    case 'delivery':
      return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
    case 'payment':
      return <CurrencyDollarIcon className="h-5 w-5 text-blue-500" />;
    default:
      return <BellIcon className="h-5 w-5 text-gray-400" />;
  }
}

export default function ActivityFeed() {
  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-lg">
      <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Activity</h3>
      </div>
      <div className="divide-y divide-gray-200">
        <ul className="divide-y divide-gray-200">
          {activityItems.map((item) => (
            <li key={item.id} className="py-4 px-4">
              <div className="flex space-x-3">
                <div className="flex-shrink-0">
                  <ActivityIcon type={item.type} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="font-medium">{item.person}</span> {item.action}{' '}
                    <span className="font-medium text-indigo-600">{item.target}</span>
                  </p>
                  <p className="text-sm text-gray-500">
                    <time dateTime={item.dateTime}>{item.date}</time>
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="px-4 py-4 text-center text-sm">
          <Link href="#" className="font-medium text-indigo-600 hover:text-indigo-500">
            View all activity
          </Link>
        </div>
      </div>
    </div>
  );
}