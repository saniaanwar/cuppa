import { api, ApiError } from './apiClient.js';
import { brewFromBackend, brewToBackend } from './brewMapper.js';

function friendlyError(err, fallback) {
  if (err instanceof ApiError) return new Error(err.message);
  return new Error(fallback);
}

export async function listBrews() {
  try {
    const docs = await api.get('/brews');
    return docs.map(brewFromBackend);
  } catch (err) {
    throw friendlyError(err, 'Could not load your brews.');
  }
}

export async function createBrew(input) {
  try {
    const doc = await api.post('/brews', brewToBackend(input));
    return brewFromBackend(doc);
  } catch (err) {
    throw friendlyError(err, 'Could not save that brew.');
  }
}

export async function updateBrew(id, input) {
  try {
    const doc = await api.put(`/brews/${id}`, {
      ...brewToBackend(input),
      updatedAt: new Date().toISOString(),
    });
    return brewFromBackend(doc);
  } catch (err) {
    throw friendlyError(err, 'Could not update that brew.');
  }
}

export async function deleteBrew(id) {
  try {
    await api.del(`/brews/${id}`);
  } catch (err) {
    throw friendlyError(err, 'Could not delete that brew.');
  }
}
