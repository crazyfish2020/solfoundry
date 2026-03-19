'use client';

import { useState } from 'react';

// Mock data - would come from API
const TREASURY_DATA = {
  solBalance: 12500.5,
  findrBalance: 5000000,
  totalPaidOut: 2500000,
  totalBurned: 750000,
};

const DISTRIBUTION_DATA = [
  { name: 'Treasury', value: 40, color: '#9945FF' },
  { name: 'Liquidity', value: 30, color: '#14F195' },
  { name: 'Team (1% vesting)', value: 1, color: '#F59E0B' },
  { name: 'Community', value: 29, color: '#3B82F6' },
];

export function TokenomicsPage() {
  const [timeRange, setTimeRange] = useState('30d');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Tokenomics</h1>
        <p className="text-gray-400 mt-1">$FNDRY distribution, buyback mechanics, and treasury stats</p>
      </div>

      {/* Callout */}
      <div className="p-4 bg-gradient-to-r from-[#9945FF]/20 to-[#14F195]/20 rounded-lg border border-[#9945FF]/30">
        <p className="text-white font-semibold">
          🚀 No VC. No presale. No airdrop. Earn by building.
        </p>
      </div>

      {/* Token Info Card */}
      <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-800">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm">Contract Address</p>
            <p className="text-[#14F195] font-mono text-sm">0xFNDRY...SOL123</p>
          </div>
          <button className="px-3 py-1 text-xs bg-gray-800 text-white rounded hover:bg-gray-700">
            Copy
          </button>
        </div>
        <div className="mt-3 flex gap-4 text-sm">
          <span className="text-gray-400">Chain: <span className="text-white">Solana</span></span>
          <span className="text-gray-400">Decimals: <span className="text-white">9</span></span>
        </div>
      </div>

      {/* Distribution Chart */}
      <div className="p-6 bg-gray-900/50 rounded-xl border border-gray-800">
        <h2 className="text-lg font-bold text-white mb-4">Token Distribution</h2>
        <div className="flex items-center justify-center gap-8">
          {/* Donut Chart */}
          <div className="relative w-40 h-40">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {DISTRIBUTION_DATA.map((item, index) => {
                const offset = DISTRIBUTION_DATA.slice(0, index).reduce((acc, d) => acc + d.value, 0);
                const circumference = 2 * Math.PI * 40;
                const dashArray = (item.value / 100) * circumference;
                const dashOffset = (offset / 100) * circumference;
                return (
                  <circle
                    key={item.name}
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke={item.color}
                    strokeWidth="20"
                    strokeDasharray={`${dashArray} ${circumference - dashArray}`}
                    strokeDashoffset={-dashOffset}
                  />
                );
              })}
            </svg>
          </div>
          {/* Legend */}
          <div className="space-y-2">
            {DISTRIBUTION_DATA.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-gray-300">{item.name}</span>
                <span className="text-white font-mono">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Treasury Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-800">
          <p className="text-gray-400 text-sm">SOL Balance</p>
          <p className="text-xl font-bold text-white font-mono">{TREASURY_DATA.solBalance.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-800">
          <p className="text-gray-400 text-sm">$FNDRY Balance</p>
          <p className="text-xl font-bold text-[#9945FF] font-mono">{TREASURY_DATA.findrBalance.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-800">
          <p className="text-gray-400 text-sm">Total Paid Out</p>
          <p className="text-xl font-bold text-[#14F195] font-mono">{TREASURY_DATA.totalPaidOut.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-800">
          <p className="text-gray-400 text-sm">Total Burned</p>
          <p className="text-xl font-bold text-red-400 font-mono">{TREASURY_DATA.totalBurned.toLocaleString()}</p>
        </div>
      </div>

      {/* Buyback Mechanics */}
      <div className="p-6 bg-gray-900/50 rounded-xl border border-gray-800">
        <h2 className="text-lg font-bold text-white mb-4">Buyback & Burn</h2>
        <div className="flex items-center justify-around">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto bg-blue-500/20 rounded-full flex items-center justify-center text-2xl">📋</div>
            <p className="mt-2 text-gray-400 text-sm">5% Fee</p>
          </div>
          <div className="text-gray-500">→</div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto bg-[#9945FF]/20 rounded-full flex items-center justify-center text-2xl">💱</div>
            <p className="mt-2 text-gray-400 text-sm">Buyback</p>
          </div>
          <div className="text-gray-500">→</div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto bg-red-500/20 rounded-full flex items-center justify-center text-2xl">🔥</div>
            <p className="mt-2 text-gray-400 text-sm">Burn</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TokenomicsPage;
