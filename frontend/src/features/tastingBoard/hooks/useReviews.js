import { useCallback, useEffect, useState } from 'react';
import * as reviewService from '../services/reviewService.js';

/**
 * Review list + CRUD against the real backend. Coffee Reviews are public
 * (every signed-in user can read all of them), so this fetches once on
 * mount regardless of which user is signed in; ownership (edit/delete only
 * on your own reviews) is still enforced here and re-checked by the server.
 */
export default function useReviews(user) {
  const [reviews, setReviews] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    reviewService.listReviews().then(
      (list) => {
        if (!cancelled) {
          setReviews(list);
          setReady(true);
        }
      },
      () => {
        if (!cancelled) setReady(true);
      },
    );
    return () => {
      cancelled = true;
    };
  }, []);

  const isOwner = useCallback((review) => Boolean(user && review.authorId === user.id), [user]);

  const addReview = useCallback(async (input) => {
    const review = await reviewService.createReview(input);
    setReviews((prev) => [review, ...prev]);
    return review;
  }, []);

  const updateReview = useCallback(async (id, input) => {
    const review = await reviewService.updateReview(id, input);
    setReviews((prev) => prev.map((r) => (r.id === id ? review : r)));
    return review;
  }, []);

  const deleteReview = useCallback(async (id) => {
    await reviewService.deleteReview(id);
    setReviews((prev) => prev.filter((r) => r.id !== id));
  }, []);

  return { reviews, ready, isOwner, addReview, updateReview, deleteReview };
}
