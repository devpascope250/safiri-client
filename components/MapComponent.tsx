

// 'use client';
// import React, { useState, useEffect, useCallback, useMemo } from 'react';
// import { GoogleMap, DirectionsRenderer, Marker, Polyline, useJsApiLoader } from '@react-google-maps/api';

// const containerStyle = {
//   width: '100%',
//   height: '500px'
// };

// interface LocationPoint {
//   lat: number;
//   lng: number;
//   name?: string;
// }

// interface MapComponentProps {
//   origin: LocationPoint;
//   currentLocation: LocationPoint;
//   destination: LocationPoint;
//   onRouteCalculated?: (distance: string, duration: string) => void;
//   onTimeUpdate?: (remainingTime: string) => void;
// }

// const MapComponent: React.FC<MapComponentProps> = ({
//   origin,
//   currentLocation,
//   destination,
//   onRouteCalculated,
//   onTimeUpdate
// }) => {
//   const [directionsToDestination, setDirectionsToDestination] = useState<google.maps.DirectionsResult | null>(null);
//   const [completedPath, setCompletedPath] = useState<google.maps.LatLng[]>([]);
//   const [remainingPath, setRemainingPath] = useState<google.maps.LatLng[]>([]);
//   const [distance, setDistance] = useState<string>('');
//   const [duration, setDuration] = useState<string>('');
//   const [remainingTime, setRemainingTime] = useState<string>('');
//   const [map, setMap] = useState<google.maps.Map | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [routePath, setRoutePath] = useState<google.maps.LatLng[]>([]);
//   const [currentProgressIndex, setCurrentProgressIndex] = useState<number>(0);

//   const { isLoaded } = useJsApiLoader({
//     id: 'google-map-script',
//     googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
//     libraries: ['places', 'geometry']
//   });

//   // Calculate the full route from origin to destination
//   const calculateFullRoute = useCallback(async () => {
//     if (!isLoaded || !window.google) return;

//     try {
//       const directionsService = new window.google.maps.DirectionsService();
//       const results = await directionsService.route({
//         origin: new window.google.maps.LatLng(origin.lat, origin.lng),
//         destination: new window.google.maps.LatLng(destination.lat, destination.lng),
//         travelMode: window.google.maps.TravelMode.DRIVING,
//       });

//       setDirectionsToDestination(results);
      
//       // Extract the full path coordinates
//       const fullPath = results.routes[0].overview_path;
//       setRoutePath(fullPath);

//       // Calculate total distance and duration
//       if (results.routes[0]?.legs[0]) {
//         const leg = results.routes[0].legs[0];
//         setDistance(leg.distance?.text || '');
//         setDuration(leg.duration?.text || '');
        
//         if (onRouteCalculated) {
//           onRouteCalculated(leg.distance?.text || '', leg.duration?.text || '');
//         }
//       }
//     } catch (err) {
//       setError('Failed to calculate route');
//       console.error(err);
//     }
//   }, [isLoaded, origin, destination, onRouteCalculated]);

//   // Update the completed and remaining paths based on current location
//   const updateRouteSegments = useCallback(() => {
//     if (routePath.length === 0) return;

//     // Find the closest point on the route to current location
//     let closestIndex = 0;
//     let minDistance = Number.MAX_VALUE;
    
//     const currentLatLng = new window.google.maps.LatLng(currentLocation.lat, currentLocation.lng);
    
//     for (let i = 0; i < routePath.length; i++) {
//       const distance = window.google.maps.geometry.spherical.computeDistanceBetween(
//         currentLatLng,
//         routePath[i]
//       );
      
//       if (distance < minDistance) {
//         minDistance = distance;
//         closestIndex = i;
//       }
//     }

//     setCurrentProgressIndex(closestIndex);
//     setCompletedPath(routePath.slice(0, closestIndex + 1));
//     setRemainingPath(routePath.slice(closestIndex));
//   }, [routePath, currentLocation, isLoaded]);

//   const calculateRemainingTime = useCallback(async () => {
//     if (!isLoaded || !window.google) return;

//     try {
//       const distanceMatrixService = new window.google.maps.DistanceMatrixService();
//       const results = await distanceMatrixService.getDistanceMatrix({
//         origins: [new window.google.maps.LatLng(currentLocation.lat, currentLocation.lng)],
//         destinations: [new window.google.maps.LatLng(destination.lat, destination.lng)],
//         travelMode: window.google.maps.TravelMode.DRIVING,
//       });

//       if (results.rows[0]?.elements[0]?.duration) {
//         const time = results.rows[0].elements[0].duration.text;
//         setRemainingTime(time);
//         if (onTimeUpdate) {
//           onTimeUpdate(time);
//         }
//       }
//     } catch (err) {
//       console.error('Error calculating remaining time:', err);
//     }
//   }, [isLoaded, currentLocation, destination, onTimeUpdate]);

//   useEffect(() => {
//     if (isLoaded) {
//       calculateFullRoute();
//     }
//   }, [isLoaded, calculateFullRoute]);

//   useEffect(() => {
//     if (isLoaded && routePath.length > 0) {
//       updateRouteSegments();
//       calculateRemainingTime();
      
//       // Update every 5 minutes (or adjust as needed)
//       const interval = setInterval(() => {
//         updateRouteSegments();
//         calculateRemainingTime();
//       }, 300000);
//       return () => clearInterval(interval);
//     }
//   }, [isLoaded, routePath, updateRouteSegments, calculateRemainingTime]);

//   const onLoad = (map: google.maps.Map) => {
//     setMap(map);
//   };

//   const onUnmount = () => {
//     setMap(null);
//   };

//   // Fit bounds to show all three points
//   const bounds = useMemo(() => {
//     if (!isLoaded || !window.google) return null;
    
//     const bounds = new window.google.maps.LatLngBounds();
//     bounds.extend(new window.google.maps.LatLng(origin.lat, origin.lng));
//     bounds.extend(new window.google.maps.LatLng(currentLocation.lat, currentLocation.lng));
//     bounds.extend(new window.google.maps.LatLng(destination.lat, destination.lng));
//     return bounds;
//   }, [isLoaded, origin, currentLocation, destination]);

//   useEffect(() => {
//     if (map && bounds) {
//       map.fitBounds(bounds);
//       // Add some padding
//       map.panToBounds(bounds, 50);
//     }
//   }, [map, bounds]);

//   if (!isLoaded) {
//     return <div className="text-center py-10">Loading Google Maps...</div>;
//   }

//   return (
//     <div className="w-full rounded-lg overflow-hidden shadow-lg border border-gray-200">
//       <div className="p-4 bg-gray-50 border-b">
//         <h3 className="font-semibold text-lg">Delivery Route</h3>
//         <div className="flex flex-wrap gap-4 mt-2">
//           {distance && duration && (
//             <div className="bg-white p-2 rounded shadow-sm">
//               <span className="font-medium">Total Distance: </span>
//               <span>{distance}</span>
//             </div>
//           )}
//           {distance && duration && (
//             <div className="bg-white p-2 rounded shadow-sm">
//               <span className="font-medium">Estimated Duration: </span>
//               <span>{duration}</span>
//             </div>
//           )}
//           {remainingTime && (
//             <div className="bg-white p-2 rounded shadow-sm">
//               <span className="font-medium">Remaining Time: </span>
//               <span>{remainingTime}</span>
//             </div>
//           )}
//         </div>
//       </div>

//       <GoogleMap
//         mapContainerStyle={containerStyle}
//         zoom={12}
//         onLoad={onLoad}
//         onUnmount={onUnmount}
//         options={{
//           streetViewControl: false,
//           mapTypeControl: false,
//           fullscreenControl: false,
//         }}
//       >
//         {/* Completed route (solid line) */}
//         {completedPath.length > 0 && (
//           <Polyline
//             path={completedPath}
//             options={{
//               strokeColor: "#3b82f6", // Blue for completed path
//               strokeOpacity: 0.8,
//               strokeWeight: 5,
//             }}
//           />
//         )}

//         {/* Remaining route (dashed line with different color) */}
//         {remainingPath.length > 0 && (
//           <Polyline
//             path={remainingPath}
//             options={{
//               strokeColor: "#f59e0b", // Amber for remaining path
//               strokeOpacity: 0.8,
//               strokeWeight: 5,
//               icons: [
//                 {
//                   icon: {
//                     path: "M 0,-1 0,1",
//                     strokeOpacity: 1,
//                     scale: 4,
//                   },
//                   offset: "0",
//                   repeat: "20px",
//                 },
//               ],
//             }}
//           />
//         )}

//         {/* Origin Marker with Label */}
//         <Marker
//           position={origin}
//           label={{
//             text: origin.name || "Origin",
//             color: "#ffffff",
//             fontSize: "14px",
//             fontWeight: "bold",
//             className: "map-label"
//           }}
//           icon={{
//             path: google.maps.SymbolPath.CIRCLE,
//             scale: 8,
//             fillColor: "#10b981", // Green
//             fillOpacity: 1,
//             strokeWeight: 2,
//             strokeColor: "#ffffff",
//           }}
//         />

//         {/* Current Location Marker - positioned on the route */}
//         {routePath.length > 0 && currentProgressIndex > 0 && (
//           <Marker
//             position={routePath[currentProgressIndex]}
//             label={{
//               text: currentLocation.name || "Current Location",
//               color: "#ffffff",
//               fontSize: "14px",
//               fontWeight: "bold",
//               className: "map-label"
//             }}
//             icon={{
//               path: google.maps.SymbolPath.CIRCLE,
//               scale: 10,
//               fillColor: "#ef4444", // Red
//               fillOpacity: 1,
//               strokeWeight: 3,
//               strokeColor: "#ffffff",
//             }}
//           />
//         )}

//         {/* Destination Marker */}
//         <Marker
//           position={destination}
//           label={{
//             text: destination.name || "Destination",
//             color: "#ffffff",
//             fontSize: "14px",
//             fontWeight: "bold",
//             className: "map-label"
//           }}
//           icon={{
//             path: google.maps.SymbolPath.CIRCLE,
//             scale: 8,
//             fillColor: "#8b5cf6", // Purple
//             fillOpacity: 1,
//             strokeWeight: 2,
//             strokeColor: "#ffffff",
//           }}
//         />
//       </GoogleMap>

//       {error && (
//         <div className="p-4 bg-red-50 text-red-600 border-t">
//           <p>{error}</p>
//         </div>
//       )}

//       <style jsx global>{`
//         .map-label {
//           background-color: rgba(0, 0, 0, 0.7);
//           padding: 2px 6px;
//           border-radius: 4px;
//           transform: translateY(-20px);
//         }
//       `}</style>
//     </div>
//   );
// };

// export default MapComponent;



'use client';
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { GoogleMap, DirectionsRenderer, Marker, Polyline, useJsApiLoader } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '500px'
};

interface LocationPoint {
  lat: number;
  lng: number;
  name?: string;
}

interface MapComponentProps {
  origin: LocationPoint;
  currentLocation: LocationPoint;
  destination: LocationPoint;
  onRouteCalculated?: (distance: string, duration: string) => void;
  onTimeUpdate?: (remainingTime: string) => void;
}

const MapComponent: React.FC<MapComponentProps> = ({
  origin,
  currentLocation,
  destination,
  onRouteCalculated,
  onTimeUpdate
}) => {
  const [directionsToDestination, setDirectionsToDestination] = useState<google.maps.DirectionsResult | null>(null);
  const [completedPath, setCompletedPath] = useState<google.maps.LatLng[]>([]);
  const [remainingPath, setRemainingPath] = useState<google.maps.LatLng[]>([]);
  const [distance, setDistance] = useState<string>('');
  const [duration, setDuration] = useState<string>('');
  const [remainingTime, setRemainingTime] = useState<string>('');
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [routePath, setRoutePath] = useState<google.maps.LatLng[]>([]);
  const [currentProgressIndex, setCurrentProgressIndex] = useState<number>(0);
  const [currentAddress, setCurrentAddress] = useState<string>('');

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
    libraries: ['places', 'geometry']
  });

  // Reverse geocode current location to get address
  const getCurrentAddress = useCallback(async (location: LocationPoint) => {
    if (!isLoaded || !window.google) return;
    
    try {
      const geocoder = new window.google.maps.Geocoder();
      const response = await geocoder.geocode({
        location: { lat: location.lat, lng: location.lng }
      });
      
      if (response.results[0]) {
        setCurrentAddress(response.results[0].formatted_address);
      }
    } catch (err) {
      console.error('Error getting address:', err);
    }
  }, [isLoaded]);

  // Calculate the full route from origin to destination
  const calculateFullRoute = useCallback(async () => {
    if (!isLoaded || !window.google) return;

    try {
      const directionsService = new window.google.maps.DirectionsService();
      const results = await directionsService.route({
        origin: new window.google.maps.LatLng(origin.lat, origin.lng),
        destination: new window.google.maps.LatLng(destination.lat, destination.lng),
        travelMode: window.google.maps.TravelMode.DRIVING,
      });

      setDirectionsToDestination(results);
      
      // Extract the full path coordinates
      const fullPath = results.routes[0].overview_path;
      setRoutePath(fullPath);

      // Calculate total distance and duration
      if (results.routes[0]?.legs[0]) {
        const leg = results.routes[0].legs[0];
        setDistance(leg.distance?.text || '');
        setDuration(leg.duration?.text || '');
        
        if (onRouteCalculated) {
          onRouteCalculated(leg.distance?.text || '', leg.duration?.text || '');
        }
      }
    } catch (err) {
      setError('Failed to calculate route');
      console.error(err);
    }
  }, [isLoaded, origin, destination, onRouteCalculated]);

  // Update the completed and remaining paths based on current location
  const updateRouteSegments = useCallback(() => {
    if (routePath.length === 0) return;

    // Find the closest point on the route to current location
    let closestIndex = 0;
    let minDistance = Number.MAX_VALUE;
    
    const currentLatLng = new window.google.maps.LatLng(currentLocation.lat, currentLocation.lng);
    
    for (let i = 0; i < routePath.length; i++) {
      const distance = window.google.maps.geometry.spherical.computeDistanceBetween(
        currentLatLng,
        routePath[i]
      );
      
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = i;
      }
    }

    setCurrentProgressIndex(closestIndex);
    setCompletedPath(routePath.slice(0, closestIndex + 1));
    setRemainingPath(routePath.slice(closestIndex));
    
    // Update current address whenever location changes
    getCurrentAddress(currentLocation);
  }, [routePath, currentLocation, isLoaded, getCurrentAddress]);

  const calculateRemainingTime = useCallback(async () => {
    if (!isLoaded || !window.google) return;

    try {
      const distanceMatrixService = new window.google.maps.DistanceMatrixService();
      const results = await distanceMatrixService.getDistanceMatrix({
        origins: [new window.google.maps.LatLng(currentLocation.lat, currentLocation.lng)],
        destinations: [new window.google.maps.LatLng(destination.lat, destination.lng)],
        travelMode: window.google.maps.TravelMode.DRIVING,
      });

      if (results.rows[0]?.elements[0]?.duration) {
        const time = results.rows[0].elements[0].duration.text;
        setRemainingTime(time);
        if (onTimeUpdate) {
          onTimeUpdate(time);
        }
      }
    } catch (err) {
      console.error('Error calculating remaining time:', err);
    }
  }, [isLoaded, currentLocation, destination, onTimeUpdate]);

  useEffect(() => {
    if (isLoaded) {
      calculateFullRoute();
    }
  }, [isLoaded, calculateFullRoute]);

  useEffect(() => {
    if (isLoaded && routePath.length > 0) {
      updateRouteSegments();
      calculateRemainingTime();
      
      // Update every 5 minutes (or adjust as needed)
      const interval = setInterval(() => {
        updateRouteSegments();
        calculateRemainingTime();
      }, 300000);
      return () => clearInterval(interval);
    }
  }, [isLoaded, routePath, updateRouteSegments, calculateRemainingTime]);

  const onLoad = (map: google.maps.Map) => {
    setMap(map);
  };

  const onUnmount = () => {
    setMap(null);
  };

  // Fit bounds to show all three points
  const bounds = useMemo(() => {
    if (!isLoaded || !window.google) return null;
    
    const bounds = new window.google.maps.LatLngBounds();
    bounds.extend(new window.google.maps.LatLng(origin.lat, origin.lng));
    bounds.extend(new window.google.maps.LatLng(currentLocation.lat, currentLocation.lng));
    bounds.extend(new window.google.maps.LatLng(destination.lat, destination.lng));
    return bounds;
  }, [isLoaded, origin, currentLocation, destination]);

  useEffect(() => {
    if (map && bounds) {
      map.fitBounds(bounds);
      // Add some padding
      map.panToBounds(bounds, 50);
    }
  }, [map, bounds]);

  if (!isLoaded) {
    return <div className="text-center py-10">Loading Google Maps...</div>;
  }

  return (
    <div className="w-full rounded-lg overflow-hidden shadow-lg border border-gray-200">
      <div className="p-4 bg-gray-50 border-b">
        <h3 className="font-semibold text-lg">Delivery Route</h3>
        <div className="flex flex-wrap gap-4 mt-2">
          {distance && duration && (
            <div className="bg-white p-2 rounded shadow-sm">
              <span className="font-medium">Total Distance: </span>
              <span>{distance}</span>
            </div>
          )}
          {distance && duration && (
            <div className="bg-white p-2 rounded shadow-sm">
              <span className="font-medium">Estimated Duration: </span>
              <span>{duration}</span>
            </div>
          )}
          {remainingTime && (
            <div className="bg-white p-2 rounded shadow-sm">
              <span className="font-medium">Remaining Time: </span>
              <span>{remainingTime}</span>
            </div>
          )}
          {currentAddress && (
            <div className="bg-white p-2 rounded shadow-sm w-full">
              <span className="font-medium">Current Location: </span>
              <span className="truncate">{currentAddress}</span>
            </div>
          )}
        </div>
      </div>

      <GoogleMap
        mapContainerStyle={containerStyle}
        zoom={12}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={{
          streetViewControl: false,
          mapTypeControl: false,
          fullscreenControl: false,
        }}
      >
        {/* Completed route (solid line) */}
        {completedPath.length > 0 && (
          <Polyline
            path={completedPath}
            options={{
              strokeColor: "#3b82f6", // Blue for completed path
              strokeOpacity: 0.8,
              strokeWeight: 5,
            }}
          />
        )}

        {/* Remaining route (dashed line with different color) */}
        {remainingPath.length > 0 && (
          <Polyline
            path={remainingPath}
            options={{
              strokeColor: "#f59e0b", // Amber for remaining path
              strokeOpacity: 0.8,
              strokeWeight: 5,
              icons: [
                {
                  icon: {
                    path: "M 0,-1 0,1",
                    strokeOpacity: 1,
                    scale: 4,
                  },
                  offset: "0",
                  repeat: "20px",
                },
              ],
            }}
          />
        )}

        {/* Origin Marker with Label */}
        <Marker
          position={origin}
          label={{
            text: origin.name || "Origin",
            color: "#ffffff",
            fontSize: "14px",
            fontWeight: "bold",
            className: "map-label"
          }}
          icon={{
            path: google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: "#10b981", // Green
            fillOpacity: 1,
            strokeWeight: 2,
            strokeColor: "#ffffff",
          }}
        />

        {/* Current Location Marker - positioned on the route */}
        {routePath.length > 0 && currentProgressIndex > 0 && (
          <Marker
            position={routePath[currentProgressIndex]}
            title={currentAddress}
            label={{
              text: currentLocation.name || "Current Location",
              color: "#ffffff",
              fontSize: "14px",
              fontWeight: "bold",
              className: "map-label"
            }}
            icon={{
              path: google.maps.SymbolPath.CIRCLE,
              scale: 10,
              fillColor: "#ef4444", // Red
              fillOpacity: 1,
              strokeWeight: 3,
              strokeColor: "#ffffff",
            }}
          />
        )}

        {/* Destination Marker */}
        <Marker
          position={destination}
          label={{
            text: destination.name || "Destination",
            color: "#ffffff",
            fontSize: "14px",
            fontWeight: "bold",
            className: "map-label"
          }}
          icon={{
            path: google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: "#8b5cf6", // Purple
            fillOpacity: 1,
            strokeWeight: 2,
            strokeColor: "#ffffff",
          }}
        />
      </GoogleMap>

      {error && (
        <div className="p-4 bg-red-50 text-red-600 border-t">
          <p>{error}</p>
        </div>
      )}

      <style jsx global>{`
  .map-label {
    background-color: rgba(0, 0, 0, 0.7);
    padding: 2px 6px;
    border-radius: 4px;
    transform: translateY(-20px);
    z-index: 4;  // Ensure labels appear above everything
  }
`}</style>
    </div>
  );
};

export default MapComponent;