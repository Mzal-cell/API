import { create } from 'zustand';

const useNotificationStore = create((set) => ({
  notifications: [],

  // Add a new notification to the array
  addNotification: (message, type) => {
    const id = Date.now();
    set((state) => ({
      notifications: [...state.notifications, { id, message, type }],
    }));

    // Auto-dismiss logic handled here or in the component
    // We will handle it in the component for better React lifecycle control
  },

  // Filter out the notification by ID
  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
}));

export default useNotificationStore;