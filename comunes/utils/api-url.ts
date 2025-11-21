const getApiUrl = (): string => {
  const serverUrl = import.meta.env.VITE_API_URL;
  const isDev = import.meta.env.MODE === 'development';
  
  // In development, always use the configured URL
  if (isDev) {
    return serverUrl;
  }

  const hostname = window.location.hostname;
  
  // Check if we're running locally or on the server itself
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'http://localhost:11790';
  }
  
  // Check if we're on the local network
  if (hostname.startsWith('192.168.')) {
    return 'http://192.168.0.77:11790';
  }
  
  // Default to the configured server URL
  return serverUrl;
}

export default getApiUrl;