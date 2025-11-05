import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Driver {
  id: number;
  name: string;
  distance: string;
  avatar: string;
  status: 'online' | 'offline';
  position: { lat: number; lng: number };
}

const MainApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'map' | 'friends' | 'notifications' | 'profile'>('map');
  const [showNotification, setShowNotification] = useState(true);

  const mockDrivers: Driver[] = [
    {
      id: 1,
      name: 'Marc Dubois',
      distance: '2.3 km',
      avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=100&h=100&fit=crop',
      status: 'online',
      position: { lat: 48.8566, lng: 2.3522 }
    },
    {
      id: 2,
      name: 'Sophie Martin',
      distance: '5.1 km',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      status: 'online',
      position: { lat: 48.8606, lng: 2.3376 }
    },
    {
      id: 3,
      name: 'Thomas Bernard',
      distance: '8.7 km',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      status: 'offline',
      position: { lat: 48.8738, lng: 2.295 }
    },
    {
      id: 4,
      name: 'Julie Petit',
      distance: '12.4 km',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      status: 'online',
      position: { lat: 48.8429, lng: 2.3205 }
    }
  ];

  const notifications = [
    { id: 1, text: 'Marc Dubois est maintenant ? proximit?', time: 'Il y a 5 min', type: 'proximity' },
    { id: 2, text: 'Sophie Martin a accept? votre demande d\'ami', time: 'Il y a 1h', type: 'friend' },
    { id: 3, text: 'Thomas Bernard est en route vers Paris', time: 'Il y a 3h', type: 'status' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 overflow-hidden">
      {/* Header avec effet glassmorphism */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 px-4 pt-12 pb-6"
      >
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-white text-xl font-bold">TruckMate</h1>
              <p className="text-cyan-300 text-xs">Routiers connect?s</p>
            </div>
          </motion.div>
          
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </motion.button>
        </div>
      </motion.div>

      {/* Notification flottante */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            className="absolute top-24 right-4 left-4 z-50 bg-gradient-to-r from-cyan-500 to-blue-500 p-4 rounded-2xl shadow-2xl backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Nouveau routier ? proximit?</p>
                  <p className="text-cyan-100 text-xs">Marc Dubois - 2.3 km</p>
                </div>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowNotification(false)}
                className="text-white/80 hover:text-white"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contenu principal avec tabs */}
      <div className="px-4 pb-24">
        <AnimatePresence mode="wait">
          {activeTab === 'map' && (
            <motion.div
              key="map"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {/* Carte interactive mock?e */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="relative h-96 bg-gradient-to-br from-blue-900/50 to-indigo-900/50 rounded-3xl overflow-hidden backdrop-blur-sm border border-white/10 shadow-2xl"
              >
                <div className="absolute inset-0 opacity-30">
                  <img 
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=600&fit=crop" 
                    alt="Carte"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Marqueurs anim?s */}
                {mockDrivers.map((driver, index) => (
                  <motion.div
                    key={driver.id}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                    className="absolute"
                    style={{
                      left: `${20 + index * 20}%`,
                      top: `${30 + index * 15}%`
                    }}
                  >
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                      className="relative"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full border-4 border-white shadow-xl overflow-hidden">
                        <img src={driver.avatar} alt={driver.name} className="w-full h-full object-cover" />
                      </div>
                      {driver.status === 'online' && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse" />
                      )}
                    </motion.div>
                  </motion.div>
                ))}

                {/* Contr?les carte */}
                <div className="absolute top-4 right-4 space-y-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center shadow-lg"
                  >
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center shadow-lg"
                  >
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </motion.button>
                </div>

                {/* Bouton Ma position */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="absolute bottom-4 right-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 rounded-full font-semibold shadow-xl flex items-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  <span>Ma position</span>
                </motion.button>
              </motion.div>

              {/* Stats rapides */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Amis en ligne', value: '12', icon: '??', color: 'from-cyan-500 to-blue-500' },
                  { label: '? proximit?', value: '4', icon: '??', color: 'from-purple-500 to-pink-500' },
                  { label: 'Notifications', value: '8', icon: '??', color: 'from-orange-500 to-red-500' }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.8 + index * 0.1, type: 'spring' }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`bg-gradient-to-br ${stat.color} p-4 rounded-2xl shadow-xl backdrop-blur-sm`}
                  >
                    <div className="text-2xl mb-1">{stat.icon}</div>
                    <div className="text-white font-bold text-xl">{stat.value}</div>
                    <div className="text-white/80 text-xs">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'friends' && (
            <motion.div
              key="friends"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white text-2xl font-bold">Mes amis</h2>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg"
                >
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </motion.button>
              </div>

              {mockDrivers.map((driver, index) => (
                <motion.div
                  key={driver.id}
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1, type: 'spring' }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <img 
                          src={driver.avatar} 
                          alt={driver.name}
                          className="w-16 h-16 rounded-full border-4 border-white/20 shadow-lg"
                        />
                        {driver.status === 'online' && (
                          <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-400 rounded-full border-2 border-white animate-pulse" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-white font-semibold text-lg">{driver.name}</h3>
                        <p className="text-cyan-300 text-sm flex items-center space-x-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                          <span>{driver.distance}</span>
                        </p>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="bg-gradient-to-br from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-xl font-semibold shadow-lg text-sm"
                    >
                      Localiser
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'notifications' && (
            <motion.div
              key="notifications"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <h2 className="text-white text-2xl font-bold mb-6">Notifications</h2>
              
              {notifications.map((notif, index) => (
                <motion.div
                  key={notif.id}
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1, type: 'spring' }}
                  whileHover={{ scale: 1.02, x: -10 }}
                  className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-xl"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{notif.text}</p>
                      <p className="text-cyan-300 text-sm mt-1">{notif.time}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Profil utilisateur */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-md p-6 rounded-3xl border border-white/20 shadow-xl"
              >
                <div className="flex flex-col items-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full border-4 border-white shadow-xl overflow-hidden mb-4"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop" 
                      alt="Profil"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <h2 className="text-white text-2xl font-bold">Jean Dupont</h2>
                  <p className="text-cyan-300 text-sm">Routier professionnel</p>
                  <div className="flex items-center space-x-2 mt-4">
                    <div className="bg-green-400 w-3 h-3 rounded-full animate-pulse" />
                    <span className="text-white text-sm">En ligne</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-6">
                  {[
                    { label: 'Trajets', value: '245' },
                    { label: 'Amis', value: '87' },
                    { label: 'Points', value: '1.2k' }
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.1 }}
                      className="text-center"
                    >
                      <div className="text-white font-bold text-2xl">{stat.value}</div>
                      <div className="text-cyan-300 text-xs">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Options */}
              <div className="space-y-3">
                {[
                  { icon: '??', label: 'Modifier le profil', color: 'from-cyan-500 to-blue-500' },
                  { icon: '??', label: 'Param?tres notifications', color: 'from-purple-500 to-pink-500' },
                  { icon: '??', label: 'Confidentialit?', color: 'from-green-500 to-teal-500' },
                  { icon: '?', label: 'Aide et support', color: 'from-orange-500 to-red-500' }
                ].map((option, index) => (
                  <motion.button
                    key={index}
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
                    whileHover={{ scale: 1.02, x: 10 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-xl flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${option.color} rounded-xl flex items-center justify-center text-2xl shadow-lg`}>
                        {option.icon}
                      </div>
                      <span className="text-white font-semibold">{option.label}</span>
                    </div>
                    <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation bottom moderne */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
        className="fixed bottom-0 left-0 right-0 bg-white/10 backdrop-blur-xl border-t border-white/20 px-4 py-4 shadow-2xl"
      >
        <div className="flex items-center justify-around max-w-md mx-auto">
          {[
            { id: 'map', icon: (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            ), label: 'Carte' },
            { id: 'friends', icon: (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ), label: 'Amis' },
            { id: 'notifications', icon: (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            ), label: 'Notifs' },
            { id: 'profile', icon: (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            ), label: 'Profil' }
          ].map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative flex flex-col items-center space-y-1 group"
            >
              <motion.div
                animate={{
                  scale: activeTab === tab.id ? 1.2 : 1,
                  y: activeTab === tab.id ? -8 : 0
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className={`${
                  activeTab === tab.id
                    ? 'text-cyan-400'
                    : 'text-white/60 group-hover:text-white'
                } transition-colors`}
              >
                {tab.icon}
              </motion.div>
              <motion.span
                animate={{
                  opacity: activeTab === tab.id ? 1 : 0.6,
                  scale: activeTab === tab.id ? 1.1 : 1
                }}
                className={`text-xs font-medium ${
                  activeTab === tab.id ? 'text-cyan-400' : 'text-white/60'
                }`}
              >
                {tab.label}
              </motion.span>
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-cyan-400 rounded-full"
                />
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default MainApp;
