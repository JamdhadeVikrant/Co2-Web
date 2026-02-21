export const metadata = { title: 'Pollution Alerts - Carbon Tracker' };

export default function AlertsPage() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Pollution Alerts</h2>
      <p className="text-gray-600">List of real-time pollution alerts will appear here.</p>
      {/* In the original app, AlertCard components and data are rendered.  Replicate
          by mapping a JSON array to similar cards as in DashboardPage. */}
    </div>
  );
}
