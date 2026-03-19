'use client';

import { useState } from 'react';

interface Requirement {
  id: string;
  text: string;
  completed: boolean;
}

interface Submission {
  id: string;
  author: string;
  avatar: string;
  status: 'pending' | 'approved' | 'denied';
  reviewScore: number;
  date: string;
}

const mockBounty = {
  id: 1,
  title: 'Search & Filter Engine',
  tier: 'T1',
  reward: 200000,
  category: 'backend',
  status: 'open',
  deadline: '2026-03-22T23:59:59Z',
  description: `Full-text search and filtering for bounties. Fast, relevant results with multiple filter options.`,
  requirements: [
    { id: '1', text: 'GET /bounties/search?q=keyword — full-text search', completed: false },
    { id: '2', text: 'Filter params: tier, category, status, reward_min, reward_max', completed: false },
    { id: '3', text: 'Sort by: newest, reward, deadline, popularity', completed: false },
    { id: '4', text: 'Pagination with total count', completed: false },
    { id: '5', text: 'PostgreSQL full-text search with tsvector + GIN index', completed: false },
  ],
  submissions: [
    { id: '1', author: 'devpro', avatar: '👨‍💻', status: 'pending', reviewScore: 0, date: '2026-03-19' },
  ] as Submission[],
};

export function BountyDetailPage() {
  const [requirements] = useState<Requirement[]>(mockBounty.requirements);
  const timeLeft = '72h';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="px-2 py-1 text-xs font-medium bg-yellow-500/20 text-yellow-400 rounded">
              {mockBounty.tier}
            </span>
            <span className="px-2 py-1 text-xs font-medium bg-blue-500/20 text-blue-400 rounded">
              {mockBounty.category}
            </span>
            <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded">
              {mockBounty.status}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white">{mockBounty.title}</h1>
        </div>
        
        {/* Sidebar Stats */}
        <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-800 space-y-3 lg:min-w-[250px]">
          <div className="flex justify-between">
            <span className="text-gray-400">Reward</span>
            <span className="text-[#14F195] font-bold font-mono">{mockBounty.reward.toLocaleString()} $FNDRY</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Time Left</span>
            <span className="text-white font-mono">{timeLeft}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Views</span>
            <span className="text-white">1,234</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Submissions</span>
            <span className="text-white">{mockBounty.submissions.length}</span>
          </div>
          <button className="w-full mt-4 py-2 bg-[#9945FF] hover:bg-[#7c3aed] text-white font-medium rounded-lg transition-colors">
            Submit PR
          </button>
        </div>
      </div>

      {/* Description */}
      <div className="p-6 bg-gray-900/50 rounded-lg border border-gray-800">
        <h2 className="text-lg font-bold text-white mb-4">Description</h2>
        <p className="text-gray-300 whitespace-pre-wrap">{mockBounty.description}</p>
      </div>

      {/* Requirements */}
      <div className="p-6 bg-gray-900/50 rounded-lg border border-gray-800">
        <h2 className="text-lg font-bold text-white mb-4">Requirements</h2>
        <ul className="space-y-3">
          {requirements.map((req) => (
            <li key={req.id} className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={req.completed}
                readOnly
                className="mt-1 w-4 h-4 rounded border-gray-600 bg-gray-800 text-[#9945FF] focus:ring-[#9945FF]"
              />
              <span className={req.completed ? 'text-gray-500 line-through' : 'text-gray-300'}>
                {req.text}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* GitHub Issue Link */}
      <div className="flex items-center gap-2">
        <span className="text-gray-400">Linked GitHub Issue:</span>
        <a
          href="#"
          className="text-[#9945FF] hover:underline flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
          View on GitHub
        </a>
      </div>

      {/* Submissions */}
      <div className="p-6 bg-gray-900/50 rounded-lg border border-gray-800">
        <h2 className="text-lg font-bold text-white mb-4">
          Submissions ({mockBounty.submissions.length})
        </h2>
        
        {mockBounty.submissions.length > 0 ? (
          <div className="space-y-3">
            {mockBounty.submissions.map((sub) => (
              <div key={sub.id} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{sub.avatar}</span>
                  <div>
                    <p className="text-white font-medium">{sub.author}</p>
                    <p className="text-gray-500 text-sm">{sub.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 text-xs rounded ${
                    sub.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                    sub.status === 'approved' ? 'bg-green-500/20 text-green-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {sub.status}
                  </span>
                  {sub.reviewScore > 0 && (
                    <span className="text-[#9945FF]">Score: {sub.reviewScore}/10</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center py-8">No submissions yet. Be the first!</p>
        )}
      </div>

      {/* Activity Feed */}
      <div className="p-6 bg-gray-900/50 rounded-lg border border-gray-800">
        <h2 className="text-lg font-bold text-white mb-4">Activity</h2>
        <div className="space-y-3 text-sm">
          <div className="flex gap-3">
            <span className="text-gray-500">2026-03-19</span>
            <span className="text-gray-300">Bounty created</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BountyDetailPage;
