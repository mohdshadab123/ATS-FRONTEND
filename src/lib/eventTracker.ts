
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

const API = (import.meta.env.VITE_API_URL || 'http://localhost:8000') + '/api/events';

export function trackEvent(event) {
  const body = {
    ...event,
    correlation_id: window.__correlation_id || uuidv4(),
    source: 'frontend'
  };
  try {
    const blob = new Blob([JSON.stringify(body)], { type: 'application/json' });
    navigator.sendBeacon(API, blob);
  } catch (e) {
    axios.post(API, body).catch(()=>{});
  }
}
