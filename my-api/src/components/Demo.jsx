import React from 'react';
import useNotificationStore from '../store/useNotificationStore';

const Demo = () => {
  const addNotification = useNotificationStore((state) => state.addNotification);

  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h1>Global Notification System</h1>
      <button 
        onClick={() => addNotification('Success! Action completed.', 'success')}
        style={{ marginRight: '10px', padding: '10px 20px', cursor: 'pointer', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px' }}
      >
        Show Success
      </button>
      <button 
        onClick={() => addNotification('Error! Something went wrong.', 'error')}
        style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#F44336', color: 'white', border: 'none', borderRadius: '5px' }}
      >
        Show Error
      </button>
    </div>
  );
};

export default Demo;