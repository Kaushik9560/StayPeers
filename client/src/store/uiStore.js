import { useState } from 'react';

// A simple UI state hook for component controls
export const useUiStore = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return {
    sidebarOpen,
    setSidebarOpen,
    activeFilter,
    setActiveFilter,
    notificationsOpen,
    setNotificationsOpen
  };
};
