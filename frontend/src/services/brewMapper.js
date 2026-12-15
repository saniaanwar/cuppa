import { formatRatio, parseRatio, formatBrewTimeInput, parseBrewTime } from '../utils/format.js';

export function brewToBackend(brew) {
  return {
    beanName: brew.bean,
    origin: brew.origin,
    method: brew.method,
    grindSize: brew.grind,
    ratio: formatRatio(brew.ratio),
    brewTime: formatBrewTimeInput(brew.brewTimeSec),
    waterTemp: brew.tempF,
    rating: brew.rating,
    date: brew.date,
    notes: brew.notes ?? '',
    updatedAt: brew.updatedAt,
  };
}

export function brewFromBackend(doc) {
  return {
    id: doc._id,
    bean: doc.beanName,
    origin: doc.origin ?? '',
    method: doc.method,
    grind: doc.grindSize ?? '',
    ratio: parseRatio(doc.ratio) ?? (Number(doc.ratio) || 0),
    brewTimeSec: parseBrewTime(doc.brewTime) ?? 0,
    tempF: doc.waterTemp ?? 0,
    rating: doc.rating,
    date: typeof doc.date === 'string' ? doc.date.slice(0, 10) : doc.date,
    notes: doc.notes ?? '',
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt ?? doc.createdAt,
  };
}
