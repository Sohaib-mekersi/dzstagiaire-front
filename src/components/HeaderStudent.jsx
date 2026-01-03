import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBell } from 'react-icons/fa';
import logo from '../assets/logo.png';
import '../index.css';
import SearchInput from './SearchInput';

export default function HeaderStudent() {
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [currentTime, setCurrentTime] = useState(() => Date.now());

  // Mettre à jour l'heure toutes les minutes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Charger les notifications depuis localStorage
  useEffect(() => {
    const loadNotifications = () => {
      const savedNotifications = localStorage.getItem('studentNotifications');
      if (savedNotifications) {
        try {
          const notifs = JSON.parse(savedNotifications);
          setNotifications(notifs);
          // Compter les notifications non lues
          const unread = notifs.filter((n) => !n.read).length;
          setUnreadCount(unread);
        } catch (error) {
          console.error('Error loading notifications:', error);
        }
      }
    };

    loadNotifications();

    // Écouter les changements dans localStorage
    const handleStorageChange = (e) => {
      if (e.key === 'studentNotifications') {
        loadNotifications();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Vérifier les nouvelles notifications toutes les 2 secondes
  useEffect(() => {
    const checkInterval = setInterval(() => {
      const savedNotifications = localStorage.getItem('studentNotifications');
      if (savedNotifications) {
        try {
          const currentNotifs = JSON.parse(savedNotifications);
          if (JSON.stringify(currentNotifs) !== JSON.stringify(notifications)) {
            setNotifications(currentNotifs);
            const unread = currentNotifs.filter((n) => !n.read).length;
            setUnreadCount(unread);
          }
        } catch (error) {
          console.error('Error checking notifications:', error);
        }
      }
    }, 2000);

    return () => clearInterval(checkInterval);
  }, [notifications]);

  const markAsRead = (notificationId) => {
    const updatedNotifications = notifications.map((notif) =>
      notif.id === notificationId ? { ...notif, read: true } : notif
    );
    setNotifications(updatedNotifications);
    localStorage.setItem('studentNotifications', JSON.stringify(updatedNotifications));
    setUnreadCount(updatedNotifications.filter((n) => !n.read).length);
  };

  const markAllAsRead = () => {
    const updatedNotifications = notifications.map((notif) => ({ ...notif, read: true }));
    setNotifications(updatedNotifications);
    localStorage.setItem('studentNotifications', JSON.stringify(updatedNotifications));
    setUnreadCount(0);
  };

  const deleteNotification = (notificationId) => {
    const updatedNotifications = notifications.filter((notif) => notif.id !== notificationId);
    setNotifications(updatedNotifications);
    localStorage.setItem('studentNotifications', JSON.stringify(updatedNotifications));
    setUnreadCount(updatedNotifications.filter((n) => !n.read).length);
  };

  const formatRelativeTime = (timestamp) => {
    if (!timestamp) return '';
    const time = new Date(timestamp).getTime();
    const diffMs = currentTime - time;
    const diffMin = Math.floor(diffMs / (1000 * 60));
    const diffH = Math.floor(diffMin / 60);
    const diffDays = Math.floor(diffH / 24);

    if (diffMin < 1) return 'Just now';
    if (diffMin < 60) return `${diffMin} min ago`;
    if (diffH < 24) return `${diffH} h ago`;
    if (diffDays < 30) return `${diffDays} days ago`;
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-20 py-4 bg-white shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-4 md:px-8">
          <Link to="/" className="flex items-center space-x-3 cursor-pointer">
            <img src={logo} alt="logo" className="h-10" />
          </Link>
          <SearchInput />

          {/* Zone notifications */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <FaBell className="text-xl" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Dropdown notifications */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <div className="p-4 border-b border-gray-200">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-gray-800">Notifications</h3>
                      {notifications.length > 0 && (
                        <button
                          onClick={markAllAsRead}
                          className="text-sm text-blue-600 hover:text-blue-800"
                        >
                          Mark all as read
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-gray-500">
                        <p>No notifications yet</p>
                      </div>
                    ) : (
                      notifications
                        .slice()
                        .reverse()
                        .map((notification) => (
                          <div
                            key={notification.id}
                            className={`p-4 border-b border-gray-100 hover:bg-gray-50 ${
                              !notification.read ? 'bg-blue-50' : ''
                            }`}
                          >
                            <div className="flex justify-between">
                              <div className="flex-1">
                                <p className="text-sm text-gray-800">{notification.message}</p>
                                <p className="text-xs text-gray-500 mt-1">
                                  {formatRelativeTime(notification.timestamp)}
                                </p>
                              </div>
                              <div className="flex flex-col gap-1 ml-2">
                                {!notification.read && (
                                  <button
                                    onClick={() => markAsRead(notification.id)}
                                    className="text-xs text-blue-600 hover:text-blue-800"
                                    title="Mark as read"
                                  >
                                    ✓
                                  </button>
                                )}
                                <button
                                  onClick={() => deleteNotification(notification.id)}
                                  className="text-xs text-red-600 hover:text-red-800"
                                  title="Delete"
                                >
                                  ×
                                </button>
                              </div>
                            </div>
                          </div>
                        ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Fermer le dropdown en cliquant à l'extérieur */}
      {showNotifications && (
        <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
      )}
    </>
  );
}
