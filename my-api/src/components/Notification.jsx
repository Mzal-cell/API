import React, { useEffect } from 'react';
import useNotificationStore from '../store/useNotificationStore';


// 1. Define the item component first
const NotificationItem = ({ notification }) => {
  const removeNotification = useNotificationStore((state) => state.removeNotification);

  useEffect(() => {
    const timer = setTimeout(() => {
      removeNotification(notification.id);
    }, 20000);
    return () => clearTimeout(timer);
  }, [notification.id, removeNotification]);

  return (
    <div style={{
      padding: '12px',
      margin: '10px',
      borderRadius: '5px',
      backgroundColor: notification.type === 'success' ? '#4CAF50' : '#f44336',
      color: 'white'
    }}>
      {notification.message}
    </div>
  );
};

// 2. Define the Container (This is what you export)
const NotificationContainer = () => {
  const notifications = useNotificationStore((state) => state.notifications);

  return (
    <div style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 20000 }}>
      {notifications.map((n) => (
        <NotificationItem key={n.id} notification={n} />
      ))}
    </div>
  );
};

export default NotificationContainer;