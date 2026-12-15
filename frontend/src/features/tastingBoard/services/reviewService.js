/**
 * Real review persistence against the Express + MongoDB backend
 * (GET/POST /api/tastings, PUT/DELETE /api/tastings/:id). Search, roast and
 * note-chip filtering, sort and "only my reviews" all stay client-side
 * exactly as before — the backend only adds persistence, not query logic.
 */
import { api, ApiError } from '../../../services/apiClient.js';
import { reviewFromBackend, reviewToBackend } from './reviewMapper.js';

function friendlyError(err, fallback) {
  if (err instanceof ApiError) return new Error(err.message);
  return new Error(fallback);
}

export async function listReviews() {
  try {
    const docs = await api.get('/tastings');
    return docs.map(reviewFromBackend);
  } catch (err) {
    throw friendlyError(err, 'Could not load Coffee Reviews.');
  }
}

export async function createReview(input) {
  try {
    const doc = await api.post('/tastings', reviewToBackend(input));
    return reviewFromBackend(doc);
  } catch (err) {
    throw friendlyError(err, 'Could not publish your review.');
  }
}

export async function updateReview(id, input) {
  try {
    const doc = await api.put(`/tastings/${id}`, reviewToBackend(input));
    return reviewFromBackend(doc);
  } catch (err) {
    throw friendlyError(err, 'Could not update your review.');
  }
}

export async function deleteReview(id) {
  try {
    await api.del(`/tastings/${id}`);
  } catch (err) {
    throw friendlyError(err, 'Could not delete your review.');
  }
}
