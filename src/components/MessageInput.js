import React, { useState } from 'react';
import { validateMessage, sanitizeInput } from '../utils/validation';

const MessageInput = ({ onSendMessage, disabled = false, placeholder = 'Type your message...' }) => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const sanitizedMessage = sanitizeInput(message);
    const validationError = validateMessage(sanitizedMessage);
    
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setError('');
      await onSendMessage(sanitizedMessage);
      setMessage(''); // Clear input after successful send
    } catch (error) {
      console.error('Failed to send message:', error);
      setError('Failed to send message. Please try again.');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div>
      {error && (
        <div style={{ 
          color: '#e74c3c', 
          fontSize: '0.875rem', 
          marginBottom: '0.5rem',
          padding: '0.5rem',
          backgroundColor: '#fdf2f2',
          borderRadius: '5px',
          border: '1px solid #fecaca'
        }}>
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="message-input">
        <input
          type="text"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (error) setError(''); // Clear error when user starts typing
          }}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={1000}
          style={{
            opacity: disabled ? 0.6 : 1,
            cursor: disabled ? 'not-allowed' : 'text',
          }}
        />
        <button 
          type="submit" 
          disabled={disabled || !message.trim()}
          style={{
            opacity: (disabled || !message.trim()) ? 0.6 : 1,
            cursor: (disabled || !message.trim()) ? 'not-allowed' : 'pointer',
          }}
        >
          {disabled ? '...' : 'Send'}
        </button>
      </form>
      
      <div style={{ 
        fontSize: '0.75rem', 
        color: '#666', 
        marginTop: '0.5rem',
        textAlign: 'right'
      }}>
        {message.length}/1000 characters
      </div>
    </div>
  );
};

export default MessageInput;