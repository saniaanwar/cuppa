/**
 * Converts between this app's review shape (coffee, authorId, authorName,
 * date — used by every Coffee Reviews component) and the real backend's
 * /api/tastings wire shape (coffeeName, userId, username, createdAt).
 */
export function reviewToBackend(review) {
  return {
    coffeeName: review.coffee,
    roaster: review.roaster,
    origin: review.origin,
    rating: review.rating,
    notes: Array.isArray(review.notes) ? review.notes : [],
    roastLevel: review.roastLevel ?? '',
    process: review.process ?? '',
    body: review.body ?? '',
  };
}

export function reviewFromBackend(doc) {
  const createdAt = doc.createdAt ?? new Date().toISOString();
  return {
    id: doc._id,
    coffee: doc.coffeeName,
    roaster: doc.roaster,
    origin: doc.origin ?? '',
    roastLevel: doc.roastLevel ?? '',
    process: doc.process ?? '',
    rating: doc.rating,
    notes: Array.isArray(doc.notes) ? doc.notes : [],
    body: doc.body ?? '',
    authorId: doc.username,
    authorName: doc.username,
    date: typeof createdAt === 'string' ? createdAt.slice(0, 10) : createdAt,
    createdAt,
    updatedAt: doc.updatedAt ?? createdAt,
  };
}
