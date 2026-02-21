"use client";
import { useState } from 'react';

export default function CO2Calculator() {
  const [electricity, setElectricity] = useState('');
  const [travel, setTravel] = useState('');
  const [plastic, setPlastic] = useState('');
  const [lpg, setLpg] = useState('');
  const [waste, setWaste] = useState('');
  const [totalCO2, setTotalCO2] = useState(0);

  const calculate = () => {
    const elec = parseFloat(electricity) || 0;
    const trav = parseFloat(travel) || 0;
    const plast = parseFloat(plastic) || 0;
    const lpgVal = parseFloat(lpg) || 0;
    const wst = parseFloat(waste) || 0;

    const total = elec * 0.82 + trav * 0.21 + plast * 6 + lpgVal * 2.98 + wst * 0.5;
    setTotalCO2(total);
  };

  return (
    <div className="space-y-4 bg-white p-6 rounded-lg shadow">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <InputRow label="Electricity (kWh)" value={electricity} onChange={setElectricity} />
        <InputRow label="Travel (km)" value={travel} onChange={setTravel} />
        <InputRow label="Plastic (kg)" value={plastic} onChange={setPlastic} />
        <InputRow label="LPG (kg)" value={lpg} onChange={setLpg} />
        <InputRow label="Waste (kg)" value={waste} onChange={setWaste} />
      </div>
      <button
        className="mt-4 w-full rounded bg-blue-500 py-2 text-white hover:bg-blue-600"
        onClick={calculate}
      >
        CALCULATE EMISSIONS
      </button>
      {totalCO2 > 0 && (
        <div className="mt-4 space-y-2">
          <div className="text-gray-700 font-semibold">DAILY CO₂ EMISSIONS</div>
          <div className="text-2xl font-bold">{totalCO2.toFixed(2)} kg</div>
          <div className="h-2 w-full bg-gray-200 rounded">
            <div
              className="h-2 bg-green-500 rounded"
              style={{ width: `${Math.min(totalCO2 * 2, 100)}%` }}
            />
          </div>
          <div className="text-sm text-gray-600">
            {totalCO2 < 10
              ? 'LOW IMPACT'
              : totalCO2 < 25
              ? 'MODERATE IMPACT'
              : 'HIGH IMPACT'}
          </div>
        </div>
      )}
    </div>
  );
}

function InputRow({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        type="number"
        className="mt-1 rounded border-gray-300 p-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
