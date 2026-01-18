import { useState, useEffect, useCallback, useRef } from 'react';
import { GAME_CONFIG } from '../config/gameConfig';

const WS_STATES = {
  CONNECTING: 0,
  OPEN: 1,
  CLOSING: 2,
  CLOSED: 3
};

/**
 * Custom hook for WebSocket connection to 1000x Busta live feed
 */
export function useWebSocket(options = {}) {
  const {
    url = `ws://${window.location.host}${GAME_CONFIG.api.wsUrl}`,
    reconnectInterval = 3000,
    maxReconnectAttempts = 10,
    onMessage = null,
    onOpen = null,
    onClose = null,
    onError = null,
    autoConnect = true
  } = options;

  const [isConnected, setIsConnected] = useState(false);
  const [connectionState, setConnectionState] = useState('disconnected');
  const [lastMessage, setLastMessage] = useState(null);
  const [error, setError] = useState(null);
  const [reconnectAttempts, setReconnectAttempts] = useState(0);

  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);
  const shouldReconnectRef = useRef(true);

  // Clean up function
  const cleanup = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
    if (wsRef.current) {
      wsRef.current.onopen = null;
      wsRef.current.onclose = null;
      wsRef.current.onerror = null;
      wsRef.current.onmessage = null;
      if (wsRef.current.readyState === WS_STATES.OPEN) {
        wsRef.current.close();
      }
      wsRef.current = null;
    }
  }, []);

  // Connect to WebSocket
  const connect = useCallback(() => {
    cleanup();

    if (!shouldReconnectRef.current) return;

    setConnectionState('connecting');
    setError(null);

    try {
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = (event) => {
        setIsConnected(true);
        setConnectionState('connected');
        setReconnectAttempts(0);
        setError(null);
        onOpen?.(event);
      };

      ws.onclose = (event) => {
        setIsConnected(false);
        setConnectionState('disconnected');
        onClose?.(event);

        // Attempt to reconnect
        if (shouldReconnectRef.current && reconnectAttempts < maxReconnectAttempts) {
          setConnectionState('reconnecting');
          reconnectTimeoutRef.current = setTimeout(() => {
            setReconnectAttempts(prev => prev + 1);
            connect();
          }, reconnectInterval);
        }
      };

      ws.onerror = (event) => {
        setError('WebSocket connection error');
        onError?.(event);
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          setLastMessage(data);
          onMessage?.(data);
        } catch (e) {
          console.error('Failed to parse WebSocket message:', e);
        }
      };
    } catch (e) {
      setError(e.message);
      setConnectionState('error');
    }
  }, [url, reconnectInterval, maxReconnectAttempts, reconnectAttempts, onMessage, onOpen, onClose, onError, cleanup]);

  // Disconnect from WebSocket
  const disconnect = useCallback(() => {
    shouldReconnectRef.current = false;
    cleanup();
    setIsConnected(false);
    setConnectionState('disconnected');
  }, [cleanup]);

  // Send message through WebSocket
  const sendMessage = useCallback((message) => {
    if (wsRef.current && wsRef.current.readyState === WS_STATES.OPEN) {
      const data = typeof message === 'string' ? message : JSON.stringify(message);
      wsRef.current.send(data);
      return true;
    }
    return false;
  }, []);

  // Manual reconnect
  const reconnect = useCallback(() => {
    shouldReconnectRef.current = true;
    setReconnectAttempts(0);
    connect();
  }, [connect]);

  // Auto-connect on mount
  useEffect(() => {
    if (autoConnect) {
      shouldReconnectRef.current = true;
      connect();
    }

    return () => {
      shouldReconnectRef.current = false;
      cleanup();
    };
  }, [autoConnect, connect, cleanup]);

  return {
    isConnected,
    connectionState,
    lastMessage,
    error,
    reconnectAttempts,
    connect,
    disconnect,
    reconnect,
    sendMessage
  };
}

/**
 * Hook for subscribing to specific message types
 */
export function useWebSocketSubscription(ws, messageType, callback) {
  useEffect(() => {
    if (!ws.lastMessage || !callback) return;

    if (ws.lastMessage.type === messageType) {
      callback(ws.lastMessage.data);
    }
  }, [ws.lastMessage, messageType, callback]);
}

export default useWebSocket;
