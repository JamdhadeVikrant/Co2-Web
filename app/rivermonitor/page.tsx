export const metadata = { title: 'River Monitoring - Carbon Tracker' };

export default function RiverMonitorPage() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">River Monitoring</h2>
      <p className="text-gray-600">Interactive river map and analytics will go here.</p>
      {/* Map integration (e.g. Leaflet or Google Maps) can replicate functionality
          from the mobile app once data and endpoints are available. */}
    </div>
  );
}
