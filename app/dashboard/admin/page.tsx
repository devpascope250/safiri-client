import StatsCards from '@/components/dashboard/StatsCards';
import RecentShipments from '@/components/dashboard/RecentShipments';
import ShipmentMap from '@/components/dashboard/ShipmentMap';
// import ActivityFeed from '@/components/dashboard/ActivityFeed';

export default function DashboardPage() {
  return (
      <main className="flex-1 relative pb-8 z-0 overflow-y-auto">
        {/* Page header */}
        <div className="bg-white shadow">
          <div className="px-4 sm:px-6 lg:max-w-7xl lg:mx-auto lg:px-8">
            <div className="py-6 md:flex md:items-center md:justify-between">
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:leading-9 sm:truncate">
                  Dashboard
                </h1>
              </div>
              <div className="mt-4 flex md:mt-0 md:ml-4">
                {/* <button
                  type="button"
                  className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  New Shipment
                </button> */}
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="mt-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <StatsCards timeRange='7d' />

            <h2 className="mt-8 text-lg leading-6 font-medium text-gray-900">
              Overview
            </h2>
            
            {/* Main grid */}
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {/* Left column */}
              <div className="space-y-5 sm:col-span-2">
                <RecentShipments />
              </div>
              
              {/* Right column */}
              <div className="space-y-5">
                <ShipmentMap />
                {/* <ActivityFeed /> */}
              </div>
            </div>
          </div>
        </div>
      </main>
  );
}