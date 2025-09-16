import React from 'react';
import { motion } from 'framer-motion';
import { User, Wallet, Star, Award, History, Edit, LogOut } from 'lucide-react';

// --- TYPE DEFINITIONS ---
// In a real app, these would likely live in a central `types.ts` file.

interface UserProfile {
  name: string;
  avatarUrl?: string; // Optional avatar image
  walletAddress: string;
  reputation: number;
  bio: string;
}

interface Credential {
  id: string;
  eventName: string;
  date: string;
  imageUrl: string;
}

interface PastEvent {
    id: string;
    name: string;
    date: string;
    location: string;
}

interface ProfilePageProps {
  user: UserProfile;
  credentials: Credential[];
  pastEvents: PastEvent[];
  onNavigateToEvent: (eventId: string) => void;
  onDisconnectWallet: () => void;
}

// --- MOCK DATA ---
// Replace this with real data passed via props from your App.tsx.
const mockUser: UserProfile = {
  name: "Alex Johnson",
  walletAddress: "0x1A2b3c4D5e6F7g8H9i0J...",
  reputation: 87,
  bio: "Web3 developer and DAO contributor focused on building decentralized futures. Passionate about open-source and community governance."
};

const mockCredentials: Credential[] = [
  { id: '1', eventName: 'Web3 Developer Workshop', date: '2025-01-25', imageUrl: 'https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg?auto=compress&cs=tinysrgb&w=300' },
  { id: '2', eventName: 'DAO Governance Summit', date: '2025-02-15', imageUrl: 'https://images.pexels.com/photos/7788009/pexels-photo-7788009.jpeg?auto=compress&cs=tinysrgb&w=300' },
  { id: '3', eventName: 'Advanced Solidity Course', date: '2025-03-10', imageUrl: 'https://images.pexels.com/photos/1105325/pexels-photo-1105325.jpeg?auto=compress&cs=tinysrgb&w=300' },
];

const mockPastEvents: PastEvent[] = [
    { id: '1', name: 'Web3 Developer Workshop', date: '2025-01-25', location: 'San Francisco, CA' },
    { id: '2', name: 'DAO Governance Summit', date: '2025-02-15', location: 'Virtual Event' },
];


// --- COMPONENT ---

export function ProfilePage({ user = mockUser, credentials = mockCredentials, pastEvents = mockPastEvents, onNavigateToEvent, onDisconnectWallet }: ProfilePageProps) {
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
    }),
  };

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <motion.div initial="hidden" animate="visible" variants={itemVariants} className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">My Profile</h1>
          <p className="text-gray-400 text-lg">View your reputation, credentials, and event history.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column (Sticky Sidebar) */}
          <motion.div 
            className="lg:col-span-1 lg:sticky top-24 h-fit"
            initial="hidden" animate="visible" variants={itemVariants} custom={1}
          >
            <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/10">
              <div className="text-center">
                <div className="w-24 h-24 bg-white/5 rounded-full mx-auto mb-4 flex items-center justify-center">
                  {user.avatarUrl ? (
                    <img src={user.avatarUrl} alt={user.name} className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <User size={40} className="text-gray-400" />
                  )}
                </div>
                <h2 className="text-2xl font-bold text-white">{user.name}</h2>
                <div className="flex items-center justify-center space-x-2 text-gray-400 mt-1">
                  <Wallet size={14} />
                  <span>{user.walletAddress}</span>
                </div>
              </div>

              <div className="border-b border-white/10 my-6"></div>

              <div className="text-center">
                <p className="text-gray-400 text-sm mb-1">Reputation Score</p>
                <p className="text-5xl font-bold bg-gradient-to-br from-blue-400 to-purple-400 bg-clip-text text-transparent">{user.reputation}</p>
              </div>

               <div className="border-b border-white/10 my-6"></div>

              <div>
                <h3 className="font-semibold text-white mb-2">About</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{user.bio}</p>
              </div>

              <div className="mt-8 space-y-3">
                 <motion.button whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="w-full flex items-center justify-center space-x-2 bg-white/10 text-white py-3 rounded-full font-semibold">
                    <Edit size={16}/><span>Edit Profile</span>
                </motion.button>
                 <motion.button onClick={onDisconnectWallet} whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="w-full flex items-center justify-center space-x-2 text-red-400 hover:bg-red-500/10 py-3 rounded-full font-semibold">
                    <LogOut size={16}/><span>Disconnect</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Right Column (Main Content) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Verifiable Credentials */}
            <motion.div 
                className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/10"
                initial="hidden" animate="visible" variants={itemVariants} custom={2}
            >
              <h2 className="text-2xl font-semibold text-white mb-6">Verifiable Credentials</h2>
              {credentials.length > 0 ? (
                <motion.div 
                    className="grid grid-cols-2 sm:grid-cols-3 gap-4"
                    variants={{ visible: { transition: { staggerChildren: 0.05 }}}}
                >
                  {credentials.map(cred => (
                    <motion.div 
                        key={cred.id} 
                        variants={itemVariants}
                        whileHover={{scale: 1.05, y: -5}}
                        className="aspect-square bg-white/5 rounded-xl overflow-hidden cursor-pointer group"
                    >
                      <img src={cred.imageUrl} alt={cred.eventName} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-end">
                          <p className="font-bold text-white text-sm leading-tight">{cred.eventName}</p>
                          <p className="text-xs text-gray-300">{cred.date}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <div className="text-center py-12 border-2 border-dashed border-white/10 rounded-lg">
                    <Award size={32} className="mx-auto text-gray-500 mb-4" />
                    <h3 className="font-semibold text-white">No Credentials Yet</h3>
                    <p className="text-gray-400">Attend events to earn verifiable badges.</p>
                </div>
              )}
            </motion.div>

            {/* Event History */}
            <motion.div 
                className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/10"
                initial="hidden" animate="visible" variants={itemVariants} custom={3}
            >
              <h2 className="text-2xl font-semibold text-white mb-6">Event History</h2>
               {pastEvents.length > 0 ? (
                <ul className="space-y-3">
                    {pastEvents.map(event => (
                        <motion.li 
                            key={event.id}
                            whileHover={{scale: 1.02}}
                            onClick={() => onNavigateToEvent(event.id)}
                            className="p-4 bg-white/5 rounded-lg flex justify-between items-center cursor-pointer hover:bg-white/10 transition-colors"
                        >
                            <div>
                                <p className="font-semibold text-white">{event.name}</p>
                                <p className="text-sm text-gray-400">{event.location}</p>
                            </div>
                            <p className="text-sm text-gray-300">{event.date}</p>
                        </motion.li>
                    ))}
                </ul>
               ) : (
                 <div className="text-center py-12 border-2 border-dashed border-white/10 rounded-lg">
                    <History size={32} className="mx-auto text-gray-500 mb-4" />
                    <h3 className="font-semibold text-white">No Past Events</h3>
                    <p className="text-gray-400">Your attended events will appear here.</p>
                </div>
               )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}