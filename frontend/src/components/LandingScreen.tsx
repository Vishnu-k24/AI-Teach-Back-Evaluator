import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Search,
  Award,
  Sparkles,
  Zap,
  Plus,
  BookOpen,
  Trash2,
} from 'lucide-react';
import { UserProfile } from '../types';

interface LandingScreenProps {
  user?: UserProfile | null;
  xp?: number;
  onStartMission: (topic: string) => void;
  isLoading: boolean;
}

export interface TopicCard {
  title: string;
  category: string;
  description: string;
  icon: string;
  xp: string;
  isCustom?: boolean;
}

const CUSTOM_TOPICS_STORAGE_KEY = 'teachback_custom_topics';

const POPULAR_SUGGESTIONS = [
  { label: '⚛️ Quantum Computing', topic: 'Quantum Computing' },
  { label: '🌐 TCP/IP Handshake', topic: 'TCP/IP 3-Way Handshake' },
  { label: '📈 Supply & Demand', topic: 'Supply and Demand' },
  { label: '🧬 CRISPR Gene Editing', topic: 'CRISPR Gene Editing' },
  { label: '🕳️ Black Holes & Event Horizon', topic: 'Black Holes' },
  { label: '🐳 Docker & Containers', topic: 'Docker Containers' },
  { label: '♟️ Game Theory & Nash Equilibrium', topic: 'Game Theory' },
  { label: '⚡ Git Branching & Merging', topic: 'Git Version Control' },
  { label: '🧠 Transformers & Attention', topic: 'Transformer Neural Networks' },
  { label: '🚀 General Relativity', topic: 'General Relativity' },
];

const DEFAULT_CURATED_TOPICS: TopicCard[] = [
  // Computer Science
  {
    title: 'Binary Search Trees',
    category: 'Computer Science',
    description: 'Master hierarchical sorting, nodes, and logarithmic search.',
    icon: '🌲',
    xp: '+120 XP',
  },
  {
    title: 'HTTP APIs',
    category: 'Computer Science',
    description: 'Understand client-server requests, endpoints, and JSON.',
    icon: '🌐',
    xp: '+120 XP',
  },
  {
    title: 'Arrays & Hashing',
    category: 'Computer Science',
    description: 'Store, organize, and access data in O(1) constant time.',
    icon: '#️⃣',
    xp: '+120 XP',
  },
  {
    title: 'Recursion',
    category: 'Computer Science',
    description: 'Solve problems by breaking them into smaller self-similar subproblems.',
    icon: '♾️',
    xp: '+120 XP',
  },
  {
    title: 'Dynamic Programming',
    category: 'Computer Science',
    description: 'Optimize solutions by memoizing overlapping subproblems.',
    icon: '⚡',
    xp: '+120 XP',
  },
  {
    title: 'Machine Learning Basics',
    category: 'Computer Science',
    description: 'Understand loss functions, weights, backpropagation, and predictions.',
    icon: '🧠',
    xp: '+120 XP',
  },
  // Natural Sciences
  {
    title: 'Photosynthesis',
    category: 'Science',
    description: 'Learn how plants transform light, water, and air into glucose energy.',
    icon: '🍃',
    xp: '+120 XP',
  },
  {
    title: "Newton's Laws of Motion",
    category: 'Science',
    description: 'Explore inertia, acceleration, force, and reactive physics.',
    icon: '🪐',
    xp: '+120 XP',
  },
  {
    title: 'DNA Replication',
    category: 'Science',
    description: 'Discover how the double helix unzips and duplicates genetic code.',
    icon: '🧬',
    xp: '+120 XP',
  },
  {
    title: 'Special Relativity',
    category: 'Science',
    description: 'Time dilation, length contraction, and the speed of light barrier.',
    icon: '🚀',
    xp: '+120 XP',
  },
  // Mathematics
  {
    title: 'Bayes Theorem',
    category: 'Mathematics',
    description: 'Update probabilities dynamically given new observed evidence.',
    icon: '📊',
    xp: '+120 XP',
  },
  {
    title: 'Calculus: Derivatives',
    category: 'Mathematics',
    description: 'Measure instantaneous rates of change and slopes of curves.',
    icon: '📐',
    xp: '+120 XP',
  },
  // Economics & Business
  {
    title: 'Supply and Demand',
    category: 'Economics',
    description: 'How market equilibrium, price elasticity, and scarcity interact.',
    icon: '📈',
    xp: '+120 XP',
  },
  {
    title: 'Compound Interest',
    category: 'Economics',
    description: 'The mathematical superpower of exponential wealth accumulation.',
    icon: '💰',
    xp: '+120 XP',
  },
  // Engineering & Systems
  {
    title: 'Blockchain & Consensus',
    category: 'Engineering',
    description: 'Decentralized ledgers, cryptographic hashing, and proof of work.',
    icon: '⛓️',
    xp: '+120 XP',
  },
  {
    title: 'Docker & Microservices',
    category: 'Engineering',
    description: 'Container virtualization, namespaces, and cloud deployment.',
    icon: '🐳',
    xp: '+120 XP',
  },
];

const CATEGORIES = [
  'All',
  'Computer Science',
  'Science',
  'Mathematics',
  'Economics',
  'Engineering',
  'Custom Topics',
];

export const LandingScreen: React.FC<LandingScreenProps> = ({
  onStartMission,
  isLoading,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Custom User-Created Topics
  const [customTopics, setCustomTopics] = useState<TopicCard[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_TOPICS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modal State for adding a new custom topic
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicCategory, setNewTopicCategory] = useState('Computer Science');
  const [newTopicDescription, setNewTopicDescription] = useState('');
  const [newTopicIcon, setNewTopicIcon] = useState('💡');

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_TOPICS_STORAGE_KEY, JSON.stringify(customTopics));
    } catch { /* ignore */ }
  }, [customTopics]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim() && !isLoading) {
      onStartMission(searchQuery.trim());
    }
  };

  const handleCreateCustomTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopicTitle.trim()) return;

    const newCard: TopicCard = {
      title: newTopicTitle.trim(),
      category: newTopicCategory,
      description: newTopicDescription.trim() || `Explore and master ${newTopicTitle.trim()} with active recall.`,
      icon: newTopicIcon.trim() || '💡',
      xp: '+120 XP',
      isCustom: true,
    };

    setCustomTopics([newCard, ...customTopics]);
    setShowAddModal(false);
    setNewTopicTitle('');
    setNewTopicDescription('');
  };

  const handleDeleteCustomTopic = (topicTitle: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCustomTopics(customTopics.filter((t) => t.title !== topicTitle));
  };

  // Combine default topics + student-added custom topics
  const allTopics = [...customTopics, ...DEFAULT_CURATED_TOPICS];

  const filteredTopics = allTopics.filter((t) => {
    const matchesCategory =
      selectedCategory === 'All'
        ? true
        : selectedCategory === 'Custom Topics'
        ? t.isCustom
        : t.category === selectedCategory;

    const matchesSearch =
      !searchQuery.trim() ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full space-y-7 animate-pop-in pb-16">
      {/* Hero Header */}
      <div className="space-y-1.5">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <span>What do you want to master today?</span>
          <span>🚀</span>
        </h1>
        <p className="text-sm text-slate-500 font-medium">
          Choose from <strong>{allTopics.length} curated foundational missions</strong>, add your own custom topics, or type any subject.
        </p>
      </div>

      {/* Prominent Custom Topic Generator Box */}
      <div className="bg-gradient-to-r from-lavender-900 via-indigo-900 to-purple-900 rounded-3xl p-6 sm:p-7 text-white shadow-xl relative overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-lavender-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 -top-12 w-48 h-48 bg-softblue-500/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-amber-300 bg-amber-400/20 border border-amber-300/30 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              AI Active Recall Generator
            </span>
            <span className="text-xs text-purple-200 hidden sm:inline">• Learn whatever you desire</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black tracking-tight">
            Learn Any Custom Topic
          </h2>

          <p className="text-xs sm:text-sm text-purple-100/90 font-medium max-w-2xl leading-relaxed">
            Enter any concept, school exam topic, coding problem, scientific theory, or business principle. Our AI will instantly build an interactive 5-stage Feynman mission for it!
          </p>

          {/* Search & Launch Input Form */}
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-stretch gap-3 pt-2">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-purple-300 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g. Quantum Computing, Supply & Demand, Blockchain, Black Holes..."
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-purple-200/60 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white/20 transition backdrop-blur-sm"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !searchQuery.trim()}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-sm font-black flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 flex-shrink-0"
            >
              <Zap className="w-4 h-4 text-slate-950 fill-slate-950" />
              <span>Launch Mission</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Idea Pills */}
          <div className="pt-2">
            <p className="text-[11px] font-bold text-purple-200/80 mb-2 uppercase tracking-wider">
              Popular Topic Suggestions:
            </p>
            <div className="flex flex-wrap gap-2">
              {POPULAR_SUGGESTIONS.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onStartMission(item.topic)}
                  disabled={isLoading}
                  className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-purple-100 transition cursor-pointer flex items-center gap-1 active:scale-95"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Curated Missions Section */}
      <div className="space-y-4 pt-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-lavender-600" />
              <span>Explore Curated Foundational Missions</span>
            </h3>
            <p className="text-xs text-slate-400 font-medium">
              Filter by subject or add your own custom topic cards
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddModal(true)}
              className="px-3.5 py-2 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white text-xs font-black flex items-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Custom Topic Card</span>
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-1.5 rounded-2xl shadow-2xs overflow-x-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-lavender-600 text-white shadow-xs font-black'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {cat === 'Custom Topics' ? `⭐ ${cat} (${customTopics.length})` : cat}
            </button>
          ))}
        </div>

        {/* Mission Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Add New Mission Action Card */}
          <button
            onClick={() => setShowAddModal(true)}
            className="text-center p-5 rounded-2xl bg-lavender-50/70 hover:bg-lavender-100/80 border-2 border-dashed border-lavender-300 hover:border-lavender-400 transition-all group focus:outline-none cursor-pointer flex flex-col items-center justify-center min-h-[175px] gap-2"
          >
            <div className="w-12 h-12 rounded-2xl bg-white text-lavender-600 border border-lavender-200 flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
              <Plus className="w-6 h-6" />
            </div>
            <h4 className="font-black text-sm text-lavender-900">
              Add New Topic
            </h4>
            <p className="text-[11px] text-slate-500 max-w-[170px] leading-tight font-medium">
              Create a custom topic card to study anytime
            </p>
          </button>

          {filteredTopics.map((topic) => (
            <div
              key={topic.title}
              onClick={() => onStartMission(topic.title)}
              className={`text-left p-5 rounded-2xl bg-white border transition-all group focus:outline-none focus:ring-2 focus:ring-lavender-400 cursor-pointer flex flex-col justify-between min-h-[175px] relative ${
                topic.isCustom
                  ? 'border-amber-200 hover:border-amber-300 shadow-soft hover:shadow-md'
                  : 'border-slate-100 hover:border-lavender-300 hover:shadow-soft'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{topic.icon}</span>
                  <div className="flex items-center gap-1.5">
                    {topic.isCustom && (
                      <span className="text-[9px] font-black text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                        Custom
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-[10px] font-black text-amber-800 bg-softyellow-100 border border-softyellow-300 px-2 py-0.5 rounded-full">
                      <Award className="w-3 h-3 text-amber-500 fill-amber-400" />
                      {topic.xp}
                    </span>
                  </div>
                </div>

                <h4 className="font-black text-sm text-slate-900 group-hover:text-lavender-700 transition mb-1 line-clamp-1">
                  {topic.title}
                </h4>

                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {topic.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-lavender-600 group-hover:text-lavender-700">
                <span className="flex items-center gap-1">
                  Start Mission
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>

                {topic.isCustom && (
                  <button
                    onClick={(e) => handleDeleteCustomTopic(topic.title, e)}
                    className="text-slate-300 hover:text-red-500 p-1 cursor-pointer"
                    title="Delete custom topic"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ADD CUSTOM TOPIC MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl border border-lavender-100 space-y-4 animate-pop-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-black text-slate-900 text-lg flex items-center gap-2">
                <span>➕ Add Custom Topic</span>
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-700 font-black text-lg p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateCustomTopic} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Topic Title</label>
                <input
                  type="text"
                  required
                  value={newTopicTitle}
                  onChange={(e) => setNewTopicTitle(e.target.value)}
                  placeholder="e.g. French Revolution, Black-Scholes Model, Mitochondria..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-lavender-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Category</label>
                  <select
                    value={newTopicCategory}
                    onChange={(e) => setNewTopicCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-lavender-500 focus:outline-none bg-white"
                  >
                    <option value="Computer Science">Computer Science</option>
                    <option value="Science">Science</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Economics">Economics</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Humanities">Humanities</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Icon Emoji</label>
                  <input
                    type="text"
                    value={newTopicIcon}
                    onChange={(e) => setNewTopicIcon(e.target.value)}
                    placeholder="💡"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-lavender-500 focus:outline-none text-center"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Short Description (Optional)</label>
                <textarea
                  value={newTopicDescription}
                  onChange={(e) => setNewTopicDescription(e.target.value)}
                  placeholder="What is the core idea you want to master?"
                  rows={2}
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-lavender-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white text-xs font-black shadow-sm transition cursor-pointer"
                >
                  Save & Add Topic
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
