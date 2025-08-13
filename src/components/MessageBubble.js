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
        marginBottom: '1.5rem',
        alignItems: 'flex-end',
        gap: '0.5rem',
      }}
    >
      {isBot && (
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1rem',
            marginBottom: '0.25rem',
            flexShrink: 0,
          }}
        >
          🤖
        </div>
      )}
      
      <div
        className={`message ${isBot ? 'bot' : 'user'}`}
        style={{
          wordWrap: 'break-word',
          animation: 'messageSlideIn 0.3s ease-out',
        }}
      >
        <div style={{ marginBottom: '0.5rem', lineHeight: '1.5' }}>
          {message.content}
        </div>
        <div
          style={{
            fontSize: '0.75rem',
            opacity: 0.7,
            textAlign: isBot ? 'left' : 'right',
            display: 'flex',
            justifyContent: isBot ? 'space-between' : 'flex-end',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          {isBot && (
            <span
              style={{
                fontSize: '0.7rem',
                opacity: 0.8,
                fontWeight: '500',
              }}
            >
              AI Assistant
            </span>
          )}
          <span>{formatTime(message.created_at)}</span>
        </div>
      </div>
      
      {!isBot && (
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1rem',
            marginBottom: '0.25rem',
            flexShrink: 0,
          }}
        >
          👤
        </div>
      )}
    </div>
  );
});

export default MessageBubble;