// Add this function to your component or a utils file
export const geocodeAddress = async (address: string, city: string): Promise<{ lat: number, lon: number } | null> => {
  const query = encodeURIComponent(`${address}, ${city}`);
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${query}`;
  const res = await fetch(url);
  const data = await res.json();
  if (data && data.length > 0) {
    return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon) };
  }
  return null;
}