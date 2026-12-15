import { api, ApiError } from './apiClient.js';

const DEMO_USERNAME = 'demo_brewer';
const DEMO_PASSWORD = 'demo12345';

function friendlyError(err) {
  if (err instanceof ApiError) return new Error(err.message);
  return new Error('Could not reach the server. Check your connection and try again.');
}

export async function getSession() {
  try {
    const data = await api.get('/auth/session');
    return { id: data.username, username: data.username, isDemo: data.username === DEMO_USERNAME };
  } catch {
    return null;
  }
}

export async function register({ username, password }) {
  try {
    const data = await api.post('/auth/register', { username, password });
    return { id: data.username, username: data.username, isDemo: false };
  } catch (err) {
    throw friendlyError(err);
  }
}

export async function login({ username, password }) {
  try {
    const data = await api.post('/auth/login', { username, password });
    return { id: data.username, username: data.username, isDemo: data.username === DEMO_USERNAME };
  } catch (err) {
    throw friendlyError(err);
  }
}

export async function loginDemo() {
  return login({ username: DEMO_USERNAME, password: DEMO_PASSWORD });
}

export async function logout() {
  try {
    await api.post('/auth/logout');
  } catch {
    // Ignored: the caller clears local session state regardless of whether
    // the server call succeeds, so a network error here shouldn't block logout.
  }
}
