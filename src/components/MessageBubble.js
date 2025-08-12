import React from 'react';

const MessageBubble = React.memo(({ message }) => {
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const isBot = message.is_bot;

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isBot ? 'flex-start' : 'flex-end',
        marginBottom: '1rem',
      }}
    >
      <div
        style={{
          maxWidth: '70%',
          padding: '0.75rem 1rem',
          borderRadius: '18px',
          backgroundColor: isBot ? '#f1f3f4' : '#667eea',
          color: isBot ? '#333' : 'white',
          wordWrap: 'break-word',
          position: 'relative',
        }}
      >
        <div style={{ marginBottom: '0.25rem' }}>
          {message.content}
        </div>
        <div
          style={{
            fontSize: '0.75rem',
            opacity: 0.7,
            textAlign: 'right',
          }}
        >
          {formatTime(message.created_at)}
        </div>
        {isBot && (
          <div
            style={{
              fontSize: '0.625rem',
              opacity: 0.6,
              marginTop: '0.25rem',
              fontStyle: 'italic',
            }}
          >
            AI Assistant
          </div>
        )}
      </div>
    </div>
  );
});

export default MessageBubble;