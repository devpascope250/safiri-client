"use client";
import { useApi } from "@/lib/hooks/api-hooks";
import { formatDate } from "@/utils/resources";
import { myRoutes } from "@/utils/routes";
import {
  TruckIcon,
  CalendarIcon,
  MapPinIcon,
  CubeIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

function StatusPill({ status }: { status: string }) {
  const statusColors = {
    "In Transit": "bg-blue-100 text-blue-800",
    Delivered: "bg-green-100 text-green-800",
    Processing: "bg-yellow-100 text-yellow-800",
    Delayed: "bg-red-100 text-red-800",
  };

  return (
    <span
      className={`px-2 py-1 text-xs font-medium rounded-full ${
        statusColors[status as keyof typeof statusColors]
      }`}
    >
      {status}
    </span>
  );
}

export default function RecentShipments() {
  const { user } = useAuth();
  const { useApiQuery } = useApi();
  const { data: recentOrders } = useApiQuery<Order[]>(
    ["recent-orders"], user?.userType === "PARTNER_ADMIN" ? myRoutes.get.orders.recent_orders_partner :
    myRoutes.get.orders.recent_orders
  );
  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-lg">
      <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
        <h3 className="text-lg leading-6 font-medium text-gray-900">
          Recent Orders
        </h3>
        <p className="mt-1 max-w-2xl text-sm text-gray-500">
          Latest orders in the system
        </p>
      </div>
      <div className="bg-white overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {recentOrders?.map((shipment) => (
            <li key={shipment.id}>
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-indigo-600 truncate">
                    {shipment.orderCode}
                  </p>
                  <div className="ml-2 flex-shrink-0 flex">
                    <StatusPill status={shipment.status} />
                  </div>
                </div>
                <div className="mt-2 sm:flex sm:justify-between">
                  <div className="sm:flex">
                    <p className="flex items-center text-sm text-gray-500">
                      <MapPinIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                      {shipment.originWarehouseName} →{" "}
                      {shipment.destinationWarehouseName}
                    </p>
                    <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                      <CubeIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                      {shipment.deliveryType}
                      {/* ({shipment.} items, {shipment.weight}) */}
                    </p>
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                    <CalendarIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                    <p>Created At: {formatDate(shipment.createdAt)}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-gray-50 px-4 py-4 sm:px-6 text-right">
        {user?.userType === "PARTNER_STAFF" && (
          <Link
            href="/dashboard/staff/orders/out-going"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            View all Orders
          </Link>
        )}
      </div>
    </div>
  );
}
