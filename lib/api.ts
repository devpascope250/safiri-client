// lib/api.ts
export const getApiBaseUrl = (): string => {
  // If we're in the browser, use the client URL
//   if (typeof window !== 'undefined') {
    return 'http://localhost:5000/api';
//   }
  // If we're on the server, use the server URL
//   return process.env.NEXT_PUBLIC_SERVER_BACKEND_URL || 'http://server:5000/api';
};