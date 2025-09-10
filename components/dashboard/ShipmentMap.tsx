'use client';
import { useApi } from "@/lib/hooks/api-hooks";
import { myRoutes } from "@/utils/routes";

export default function ShipmentMap() {
  const {useApiQuery} = useApi();
  const { data: allWarehouseSDest} = useApiQuery<Warehouse[]>(['getAllwarehouseDest'], myRoutes.get.warehouse.get_my_own_warehouses);
  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-lg">
      <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Shipment Locations</h3>
      </div>
      <div className="p-4 bg-white rounded-lg shadow-md">
  <div className="relative overflow-hidden rounded-lg" style={{ paddingBottom: '56.25%' /* 16:9 Aspect Ratio */ }}>
    <iframe 
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2041612.3151504593!2d28.557560115990377!3d-1.9431391073173359!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19c29654e73840e3%3A0x7490b026cbcca103!2sRwanda!5e0!3m2!1sen!2srw!4v1755962647249!5m2!1sen!2srw" 
      className="absolute top-0 left-0 w-full h-full border-0"
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      title="Google Maps Embed - Rwanda"
    />
  </div>
  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
    <div className="bg-gray-50 p-3 rounded-lg">
      <p className="text-sm font-medium text-gray-500">Available Locations</p>
      <p className="text-xl font-semibold text-gray-900">{allWarehouseSDest?.length || 0}</p>
    </div>
    <div className="bg-gray-50 p-3 rounded-lg">
      <p className="text-sm font-medium text-gray-500">Coverage Area</p>
      <p className="text-xl font-semibold text-gray-900">Rwanda</p>
    </div>
  </div>
</div>
    </div>
  );
}