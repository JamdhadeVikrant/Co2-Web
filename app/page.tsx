import CO2Calculator from '../components/CO2Calculator';

export const metadata = { title: 'Home - Carbon Tracker' };

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center pt-12">
        <h2 className="text-4xl font-extrabold">
          Environmental Intelligence Platform
        </h2>
        <p className="mt-4 text-xl text-gray-600">
          Protecting Indian Rivers Through Advanced Monitoring & Analytics
        </p>
      </section>

      {/* Stats grid */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard value="2.4M" label="TONS CO₂ TRACKED" trend="-12%" />
        <StatCard value="847" label="RIVERS MONITORED" trend="+5%" />
        <StatCard value="156" label="ACTIVE CLEANUPS" trend="+23%" />
        <StatCard value="98.2%" label="DETECTION ACCURACY" trend="+2%" />
      </section>

      {/* Mission card */}
      <section>
        <h3 className="text-2xl font-bold mb-4">MISSION CRITICAL</h3>
        <div className="bg-white p-6 rounded-lg shadow">
          <h4 className="font-semibold">MAHAKUMBH 2027</h4>
          <p className="mt-2">
            Real-time pollution monitoring during India&apos;s largest gathering
          </p>
          <div className="mt-4">
            <div className="h-2 w-full bg-gray-200 rounded">
              <div className="h-2 w-2/3 bg-green-500 rounded"></div>
            </div>
            <p className="text-sm mt-1">Preparation: 67% Complete</p>
          </div>
        </div>
      </section>

      {/* CO2 calculator component */}
      <section>
        <h3 className="text-2xl font-bold mb-4">CO₂ EMISSION CALCULATOR</h3>
        <CO2Calculator />
      </section>

      {/* Features section (simplified) */}
      <section>
        <h3 className="text-2xl font-bold mb-4">FEATURES</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <FeatureItem
            title="SATELLITE MONITORING"
            description="AI-powered debris detection across 847 river systems"
          />
          <FeatureItem
            title="CARBON TRACKING"
            description="Individual and collective footprint analytics"
          />
          <FeatureItem
            title="CLEANUP COORDINATION"
            description="Authority & NGO deployment management"
          />
        </div>
      </section>
    </div>
  );
}

function StatCard({ value, label, trend }: { value: string; label: string; trend: string }) {
  const positive = trend.startsWith('+');
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="text-3xl font-bold">{value}</div>
      <div className="text-sm text-gray-500">{label}</div>
      <div className={`mt-2 text-sm ${positive ? 'text-green-600' : 'text-red-600'}`}>
        {trend}
      </div>
    </div>
  );
}

function FeatureItem({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h4 className="font-semibold">{title}</h4>
      <p className="text-gray-600 mt-1 text-sm">{description}</p>
    </div>
  );
}
