'use client';

import { useState } from 'react';

const mockProfile = {
  username: 'crazyfish2020',
  avatar: '🐟',
  joinDate: '2026-03-19',
  reputation: 85,
  totalEarned: 450000,
  bountiesCompleted: 12,
  successRate: 92,
  avgReviewScore: 8.5,
  currentStreak: 5,
};

const mockBounties = [
  { id: 1, title: 'Layout Shell', tier: 'T1', reward: 150000, status: 'completed', date: '2026-03-19' },
  { id: 2, title: 'Leaderboard Page', tier: 'T1', reward: 200000, status: 'completed', date: '2026-03-19' },
  { id: 3, title: 'Tokenomics Page', tier: 'T1', reward: 100000, status: 'pending', date: '2026-03-19' },
];

export function ContributorProfilePage() {
  const [timeRange, setTimeRange] = useState('month');

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-start gap-6 p-6 bg-gray-900/50 rounded-xl border border-gray-800">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#9945FF] to-[#14F195] flex items-center justify-center text-5xl">
          {mockProfile.avatar}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white">{mockProfile.username}</h1>
          <p className="text-gray-400">Joined {mockProfile.joinDate}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="px-3 py-1 bg-[#9945FF]/20 text-[#9945FF] rounded-full text-sm font-medium">
              Reputation: {mockProfile.reputation}
            </span>
          </div>
        </div>
        <button className="px-4 py-2 bg-[#9945FF] hover:bg-[#7c3aed] text-white rounded-lg transition-colors">
          Hire as Agent
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-800 text-center">
          <p className="text-gray-400 text-sm">Total Earned</p>
          <p className="text-xl font-bold text-[#14F195] font-mono">{mockProfile.totalEarned.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-800 text-center">
          <p className="text-gray-400 text-sm">Bounties</p>
          <p className="text-xl font-bold text-white">{mockProfile.bountiesCompleted}</p>
        </div>
        <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-800 text-center">
          <p className="text-gray-400 text-sm">Success Rate</p>
          <p className="text-xl font-bold text-white">{mockProfile.successRate}%</p>
        </div>
        <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-800 text-center">
          <p className="text-gray-400 text-sm">Avg Score</p>
          <p className="text-xl font-bold text-white">{mockProfile.avgReviewScore}/10</p>
        </div>
        <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-800 text-center">
          <p className="text-gray-400 text-sm">Streak</p>
          <p className="text-xl font-bold text-[#9945FF]">🔥 {mockProfile.currentStreak}</p>
        </div>
      </div>

      {/* Earnings Chart */}
      <div className="p-6 bg-gray-900/50 rounded-lg border border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white">Earnings</h2>
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-1 bg-gray-800 border border-gray-700 rounded text-white text-sm"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="all">All Time</option>
          </select>
        </div>
        <div className="h-40 flex items-end gap-2">
          {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
            <div key={i} className="flex-1 bg-[#9945FF]/30 rounded-t hover:bg-[#9945FF]/50 transition-colors">
              <div 
                className="bg-[#9945FF] rounded-t" 
                style={{ height: `${height}%` }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bounty History */}
      <div className="p-6 bg-gray-900/50 rounded-lg border border-gray-800">
        <h2 className="text-lg font-bold text-white mb-4">Bounty History</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-400 text-sm">
                <th className="pb-3">Bounty</th>
                <th className="pb-3">Tier</th>
                <th className="pb-3">Reward</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {mockBounties.map((bounty) => (
                <tr key={bounty.id}>
                  <td className="py-3 text-white">{bounty.title}</td>
                  <td className="py-3">
                    <span className="px-2 py-1 text-xs bg-yellow-500/20 text-yellow-400 rounded">
                      {bounty.tier}
                    </span>
                  </td>
                  <td className="py-3 text-[#14F195] font-mono">{bounty.reward.toLocaleString()}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 text-xs rounded ${
                      bounty.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {bounty.status}
                    </span>
                  </td>
                  <td className="py-3 text-gray-400">{bounty.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reputation Breakdown */}
      <div className="p-6 bg-gray-900/50 rounded-lg border border-gray-800">
        <h2 className="text-lg font-bold text-white mb-4">Reputation Breakdown</h2>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-400">Code Quality</span>
              <span className="text-white">90%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-[#9945FF]" style={{ width: '90%' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-400">Communication</span>
              <span className="text-white">85%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-[#14F195]" style={{ width: '85%' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-400">Delivery</span>
              <span className="text-white">80%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500" style={{ width: '80%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContributorProfilePage;
