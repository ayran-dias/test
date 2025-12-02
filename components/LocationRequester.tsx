import React, { useState, useCallback } from 'react';

interface Coordinates {
  latitude: number;
  longitude: number;
}

export const LocationRequester: React.FC = () => {
  const [coords, setCoords] = useState<Coordinates | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const requestLocation = useCallback(() => {
    setLoading(true);
    setError(null);

    if (!('geolocation' in navigator)) {
      setError('Geolocation is not supported by your browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLoading(false);
      },
      (err) => {
        // Handle standard geolocation errors
        switch (err.code) {
          case err.PERMISSION_DENIED:
            setError('User denied the request for Geolocation.');
            break;
          case err.POSITION_UNAVAILABLE:
            setError('Location information is unavailable.');
            break;
          case err.TIMEOUT:
            setError('The request to get user location timed out.');
            break;
          default:
            setError('An unknown error occurred.');
            break;
        }
        setLoading(false);
      }
    );
  }, []);

  return (
    <div className="space-y-4">
      <div className="text-sm text-slate-600 mb-4">
        Clicking the button below will trigger a browser-level permission prompt. This illustrates that location data cannot be accessed without explicit user action.
      </div>

      <button
        onClick={requestLocation}
        disabled={loading}
        className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
          loading
            ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 text-white'
        }`}
      >
        {loading ? 'Requesting Permission...' : 'Request Location Access'}
      </button>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 text-sm">
          <strong>Access Denied/Error:</strong> {error}
        </div>
      )}

      {coords && (
        <div className="p-4 bg-green-50 text-green-800 rounded-lg border border-green-200 text-sm">
          <p className="font-semibold mb-2">Access Granted:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Latitude: {coords.latitude.toFixed(4)}</li>
            <li>Longitude: {coords.longitude.toFixed(4)}</li>
          </ul>
          <p className="mt-2 text-xs text-green-700">
            This data is displayed locally and is not sent to any server in this demo.
          </p>
        </div>
      )}
    </div>
  );
};