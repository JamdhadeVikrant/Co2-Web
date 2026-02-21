"use client";
import { useState } from 'react';

export default function DashboardClient() {
  const [activeChallenge, setActiveChallenge] = useState<number | null>(null);
  const [reportLocation, setReportLocation] = useState('');

  return (
    <div className="space-y-8">
      {/* Eco-score */}
      <section>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-4xl font-bold">7.8</div>
          <div className="text-sm text-gray-500">ECO-SCORE</div>
          <div className="mt-2 h-2 w-full bg-gray-200 rounded">
            <div className="h-2 w-4/5 bg-green-500 rounded"></div>
          </div>
          <div className="mt-1 text-xs text-gray-600">RANK: #234 / 12,847</div>
        </div>
      </section>

      {/* Challenges */}
      <section>
        <h3 className="text-2xl font-bold mb-4">SUSTAINABILITY CHALLENGES</h3>
        <div className="space-y-4">
          <ChallengeCard
            title="Zero Plastic Week"
            description="Avoid single-use plastic for 7 days"
            progress="4/7 days"
            reward="50 ECO POINTS"
            active={activeChallenge === 1}
            onClick={() => setActiveChallenge(1)}
          />
          <ChallengeCard
            title="River Cleanup Volunteer"
            description="Join 3 cleanup activities this month"
            progress="1/3 activities"
            reward="100 ECO POINTS"
            active={activeChallenge === 2}
            onClick={() => setActiveChallenge(2)}
          />
          <ChallengeCard
            title="Carbon Reduction Goal"
            description="Reduce emissions by 20% this month"
            progress="12% reduced"
            reward="75 ECO POINTS"
            active={activeChallenge === 3}
            onClick={() => setActiveChallenge(3)}
          />
        </div>
      </section>

      {/* Achievements */}
      <section>
        <h3 className="text-2xl font-bold mb-4">ACHIEVEMENT BADGES</h3>
        <div className="flex flex-wrap gap-4">
          <Badge label="ECO WARRIOR" earned={true} />
          <Badge label="RIVER GUARDIAN" earned={true} />
          <Badge label="CARBON NEUTRAL" earned={false} />
          <Badge label="CLEANUP HERO" earned={true} />
        </div>
      </section>

      {/* Carbon footprint card */}
      <section>
        <h3 className="text-2xl font-bold mb-4">CARBON FOOTPRINT</h3>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex justify-between">
            <span>Monthly Emissions</span>
            <span>2.4 tons CO₂</span>
          </div>
          <div className="flex justify-between mt-2">
            <span>vs Last Month</span>
            <span className="text-green-600">-12%</span>
          </div>
          <div className="mt-4 flex space-x-2">
            {[60, 75, 55, 80, 45, 50].map((h, idx) => (
              <div key={idx} className="h-24 w-4 bg-blue-500" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </section>

      {/* Pollution alerts, actions, impact, leaderboard etc. - abbreviated for brevity */}
      <section>
        <h3 className="text-2xl font-bold mb-4">USER ACTIONS</h3>
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="font-semibold">REPORT GARBAGE LOCATION</div>
            <input
              type="text"
              className="mt-2 w-full rounded border-gray-300 p-2"
              placeholder="Enter location or coordinates"
              value={reportLocation}
              onChange={(e) => setReportLocation(e.target.value)}
            />
            <button
              disabled={!reportLocation}
              className={`mt-2 w-full rounded py-2 text-white ${
                reportLocation ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-400'
              }`}
            >
              SUBMIT REPORT
            </button>
          </div>
        </div>
      </section>

      {/* more sections can follow similar pattern */}
    </div>
  );
}

function ChallengeCard({
  title,
  description,
  progress,
  reward,
  active,
  onClick,
}: {
  title: string;
  description: string;
  progress: string;
  reward: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className={`cursor-pointer rounded-lg border p-4 shadow ${
        active ? 'border-green-500' : 'border-gray-200'
      }`}
      onClick={onClick}
    >
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-gray-600">{description}</div>
      <div className="mt-2 flex justify-between text-xs">
        <span>{progress}</span>
        <span>{reward}</span>
      </div>
    </div>
  );
}

function Badge({ label, earned }: { label: string; earned: boolean }) {
  return (
    <div className="flex flex-col items-center text-sm">
      <div className={`mb-1 text-2xl ${earned ? 'text-yellow-500' : 'text-gray-400'}`}>
        {earned ? '★' : '☆'}
      </div>
      <div className={`${earned ? '' : 'text-gray-400'}`}>{label}</div>
    </div>
  );
}
