"use client";
import React from "react";
import MapComponent from "@/components/MapComponent";
import { useApi } from "@/lib/hooks/api-hooks";
import { myRoutes } from "@/utils/routes";
import { useParams } from "next/navigation";

// Define the LocationPoint type

const DeliveryTrackingPage = () => {
  const deliverId = useParams()?.id;
  const { useApiQuery, queryClient } = useApi();
  const { data: deliveryCordinates } = useApiQuery<trackDeliveryEvent>(
    ["delivery-cordinate"],
    `${myRoutes.get.delivery.get_tracking_cordinates}/${deliverId}`
  );

  React.useEffect(() => {
    queryClient.invalidateQueries({queryKey: ["delivery-cordinate"]});
  }, [deliveryCordinates]);


  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Enhanced Delivery Tracking</h1>

      <MapComponent
        origin={{
          lat: deliveryCordinates?.originWarehouse.latitude ?? 0,
          lng: deliveryCordinates?.originWarehouse.longitude ?? 0,
          name: deliveryCordinates?.originWarehouse.name ?? "Start point",
        }}
        currentLocation={
          deliveryCordinates?.trackingEvents
            ? {
                lat: deliveryCordinates?.trackingEvents.latitude,
                lng: deliveryCordinates?.trackingEvents.longitude,
                name: "Driver"
              }
            : {
                lat: deliveryCordinates?.originWarehouse.latitude ?? 0,
                lng: deliveryCordinates?.originWarehouse.longitude ?? 0,
                name: "Start point"
              }
        }
        destination={{
          lat: deliveryCordinates?.destinationWarehouse.latitude ?? 0,
          lng: deliveryCordinates?.destinationWarehouse.longitude ?? 0,
          name: deliveryCordinates?.destinationWarehouse.name ?? "End Point"
        }}
        onRouteCalculated={(distance, duration) => {
          console.log(`Total route: ${distance}, ${duration}`);
        }}
        onTimeUpdate={(time) => {
          console.log(`Remaining time: ${time}`);
        }}
      />
    </div>
  );
};

export default DeliveryTrackingPage;
