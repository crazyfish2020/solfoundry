'use client';

import { useState } from 'react';

interface Contributor {
  rank: number;
  username: string;
  avatar: string;
  totalEarned: number;
  bountiesCompleted: number;
  reputationScore: number;
  isCurrentUser?: boolean;
}

const mockContributors: Contributor[] = [
  { rank: 1, username: 'devmaster', avatar: '🧑‍💻', totalEarned: 2500000, bountiesCompleted: 45, reputationScore: 98 },
  { rank: 2, username: 'codewarrior', avatar: '⚔️', totalEarned: 1800000, bountiesCompleted: 38, reputationScore: 95 },
  { rank: 3, username: 'blockbuilder', avatar: '🏗️', totalEarned: 1500000, bountiesCompleted: 32, reputationScore: 92 },
  { rank: 4, username: 'solfan', avatar: '☀️', totalEarned: 1200000, bountiesCompleted: 28, reputationScore: 89 },
  { rank: 5, username: 'defi_dev', avatar: '📈', totalEarned: 950000, bountiesCompleted: 22, reputationScore: 85 },
];

export function LeaderboardPage() {
  const [timePeriod, setTimePeriod] = useState<'week' | 'month' | 'all'>('all');
  const [category, setCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [contributors] = useState<Contributor[]>(mockContributors);

  const getMedal = (rank: number) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return rank;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Leaderboard</h1>
          <p className="text-gray-400 mt-1">Top contributors ranked by earnings</p>
        </div>
      </div>

      {/* Top 3 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {contributors.slice(0, 3).map((contributor) => (
          <div
            key={contributor.rank}
            className={`relative p-6 rounded-xl border ${
              contributor.rank === 1 
                ? 'bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 border-yellow-500/50' 
                : contributor.rank === 2
                ? 'bg-gradient-to-br from-gray-400/20 to-gray-500/10 border-gray-400/50'
                : 'bg-gradient-to-br from-amber-700/20 to-amber-800/10 border-amber-700/50'
            }`}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">{getMedal(contributor.rank)}</span>
              <div className="text-4xl">{contributor.avatar}</div>
            </div>
            <h3 className="text-lg font-bold text-white">{contributor.username}</h3>
            <div className="mt-3 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Earned</span>
                <span className="text-[#14F195] font-mono">{contributor.totalEarned.toLocaleString()} $FNDRY</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Bounties</span>
                <span className="text-white">{contributor.bountiesCompleted}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Reputation</span>
                <span className="text-[#9945FF]">{contributor.reputationScore}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 p-4 bg-gray-900/50 rounded-lg border border-gray-800">
        <select
          value={timePeriod}
          onChange={(e) => setTimePeriod(e.target.value as any)}
          className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#9945FF]"
        >
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="all">All Time</option>
        </select>
        
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#9945FF]"
        >
          <option value="all">All Categories</option>
          <option value="frontend">Frontend</option>
          <option value="backend">Backend</option>
          <option value="fullstack">Full Stack</option>
        </select>
        
        <input
          type="text"
          placeholder="Search username..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#9945FF]"
        />
      </div>

      {/* Rankings Table */}
      <div className="bg-gray-900/50 rounded-lg border border-gray-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Rank</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Contributor</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Earned</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Bounties</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Reputation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {contributors.map((contributor) => (
                <tr 
                  key={contributor.rank} 
                  className={`hover:bg-gray-800/30 transition-colors ${contributor.isCurrentUser ? 'bg-[#9945FF]/10' : ''}`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-lg">{getMedal(contributor.rank)}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{contributor.avatar}</span>
                      <span className="text-white font-medium">{contributor.username}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <span className="text-[#14F195] font-mono">{contributor.totalEarned.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-gray-300">
                    {contributor.bountiesCompleted}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <span className="px-2 py-1 text-xs font-medium bg-[#9945FF]/20 text-[#9945FF] rounded-full">
                      {contributor.reputationScore}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Empty State */}
      {contributors.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No contributors found</p>
        </div>
      )}
    </div>
  );
}

export default LeaderboardPage;
