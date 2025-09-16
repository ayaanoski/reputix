import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Calendar, MapPin, Users, Clock, CheckCircle, AlertCircle } from 'lucide-react';

// Assumes the Event interface is defined in a shared types file or App.tsx
interface Event {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  description: string;
  participants: number;
  capacity?: number;
  ticketType: 'free' | 'paid';
  requireApproval: boolean;
  eventImage?: string;
  skillTags?: string[];
}

interface EventDetailsPageProps {
  event: Event;
  onBack: () => void;
}

export function EventDetailsPage({ event, onBack }: EventDetailsPageProps) {
  const [isRegistered, setIsRegistered] = useState(false);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [applicationData, setApplicationData] = useState({ motivation: '' });

  const { date, time } = {
    date: new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
    time: new Date(`${event.date}T${event.time}`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  };

  const handleRegister = () => {
    if (event.requireApproval) {
      setShowApplicationForm(true);
    } else {
      setIsRegistered(true);
    }
  };

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would submit the applicationData here
    setShowApplicationForm(false);
    setIsRegistered(true); // Set state to "Application Submitted"
  };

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
        <motion.button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ArrowLeft size={18} />
          <span>Back to Events</span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Immersive Hero Section */}
            <motion.div
              className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#1a1a1a]"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
            >
              <img
                src={event.eventImage || 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=1200'}
                alt={event.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">{event.name}</h1>
              </div>
            </motion.div>

            {/* About and Skills Section */}
            <motion.div
              className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/10"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              custom={1}
            >
              <h2 className="text-2xl font-semibold text-white mb-4">About This Event</h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">{event.description}</p>

              {event.skillTags && event.skillTags.length > 0 && (
                <>
                  <div className="border-b border-white/10 my-6"></div>
                  <h2 className="text-2xl font-semibold text-white mb-4">Skills & Topics</h2>
                  <div className="flex flex-wrap gap-2">
                    {event.skillTags.map(tag => (
                      <div key={tag} className="bg-white/10 text-gray-200 px-3 py-1 rounded-full text-sm">{tag}</div>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div
              className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/10 sticky top-24"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              custom={2}
            >
              {/* Event Details */}
              <div className="space-y-4 pb-6 border-b border-white/10">
                <div className="flex items-start space-x-4">
                  <Calendar size={20} className="text-gray-400 mt-1" />
                  <div>
                    <h3 className="font-semibold text-white">{date}</h3>
                    <p className="text-gray-400 text-sm">{time}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin size={20} className="text-gray-400 mt-1" />
                  <div>
                    <h3 className="font-semibold text-white">{event.location}</h3>
                    <p className="text-gray-400 text-sm">{event.location.toLowerCase().includes('http') ? 'Virtual Event' : 'In-Person Event'}</p>
                  </div>
                </div>
                 <div className="flex items-start space-x-4">
                  <Users size={20} className="text-gray-400 mt-1" />
                  <div>
                    <h3 className="font-semibold text-white">{event.participants} Registered</h3>
                    {event.capacity && <p className="text-gray-400 text-sm">Capacity: {event.capacity}</p>}
                  </div>
                </div>
              </div>

              {/* Registration Logic */}
              <div className="pt-6">
                {isRegistered ? (
                  <div className="text-center bg-green-500/10 p-4 rounded-lg">
                    <CheckCircle className="mx-auto text-green-400 mb-2" size={32} />
                    <h3 className="font-semibold text-green-400">
                      {event.requireApproval ? 'Application Submitted' : 'You are Registered!'}
                    </h3>
                    <p className="text-sm text-green-400/80 mt-1">
                      {event.requireApproval ? 'We will notify you upon approval.' : 'Event details have been sent to your email.'}
                    </p>
                  </div>
                ) : (
                  <>
                    {event.requireApproval && !showApplicationForm && (
                      <div className="flex items-start space-x-3 bg-blue-500/10 p-3 rounded-lg mb-4">
                        <AlertCircle className="text-blue-400 mt-0.5 flex-shrink-0" size={16} />
                        <p className="text-blue-300 text-sm">This event requires organizer approval. You'll need to submit a brief application.</p>
                      </div>
                    )}
                    <motion.button
                      onClick={handleRegister}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-white text-black px-6 py-3 rounded-full font-semibold text-lg"
                    >
                      {event.requireApproval ? 'Apply to Join' : 'Register Now'}
                    </motion.button>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Application Form Modal */}
      <AnimatePresence>
        {showApplicationForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-[#1a1a1a] rounded-2xl border border-white/10 w-full max-w-lg"
            >
              <div className="p-8">
                <h2 className="text-2xl font-bold text-white mb-2">Apply for {event.name}</h2>
                <p className="text-gray-400 mb-6">Tell the organizer why you'd be a great fit for this event.</p>
                
                <form onSubmit={handleApplicationSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Why do you want to attend? *
                    </label>
                    <textarea
                      value={applicationData.motivation}
                      onChange={(e) => setApplicationData({ motivation: e.target.value })}
                      rows={5}
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-4 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none"
                      placeholder="Share your motivation, relevant experience, and what you hope to gain..."
                      required
                    />
                  </div>

                  <div className="flex items-center space-x-4 pt-4">
                    <motion.button
                      type="button"
                      onClick={() => setShowApplicationForm(false)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-white/10 text-white py-3 rounded-full font-semibold"
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-white text-black py-3 rounded-full font-semibold"
                    >
                      Submit Application
                    </motion.button>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}