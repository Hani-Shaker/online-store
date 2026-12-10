import api from './axios';

// Tolerate different response shapes: [..] / { key: [..] } / { data: [..] }
const toList = (d, key) =>
  Array.isArray(d) ? d : d?.[key] || d?.data?.[key] || (Array.isArray(d?.data) ? d.data : []);

const pick = (d, ...paths) => {
  for (const path of paths) {
    const v = path.split('.').reduce((o, p) => o?.[p], d);
    if (typeof v === 'number') return v;
  }
  return null;
};

// Loads every page of a paginated endpoint, so totals and stats are not
// limited to the first page the server returns.
export async function fetchAllPages(url, key, { limit = 100, maxPages = 100 } = {}) {
  const all = [];
  const seen = new Set();
  let page = 1;

  while (page <= maxPages) {
    const { data } = await api.get(url, { params: { page, limit } });
    const list = toList(data, key);
    const totalPages = pick(data, 'totalPages', 'pages', 'pagination.totalPages', 'pagination.pages', 'meta.totalPages', 'data.totalPages');
    const total = pick(data, 'total', 'totalCount', 'count', 'pagination.total', 'meta.total', 'data.total');

    let added = 0;
    for (const item of list) {
      const id = item._id ?? item.id ?? JSON.stringify(item);
      if (!seen.has(id)) { seen.add(id); all.push(item); added += 1; }
    }

    if (added === 0) break;                                   // empty page, or the server ignores `page`
    if (totalPages !== null && page >= totalPages) break;
    if (totalPages === null && total !== null && all.length >= total) break;
    page += 1;
  }
  return all;
}
