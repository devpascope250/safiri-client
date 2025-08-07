export default function ShipmentMap() {
  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-lg">
      <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Shipment Locations</h3>
      </div>
      <div className="p-4">
        <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
          <p className="text-gray-500">Map visualization of active shipments</p>
          {/* In a real app, you would integrate with Mapbox, Google Maps, etc. */}
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-gray-500">Active shipments</p>
            <p className="text-xl font-semibold text-gray-900">24</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Countries today</p>
            <p className="text-xl font-semibold text-gray-900">8</p>
          </div>
        </div>
      </div>
    </div>
  );
}