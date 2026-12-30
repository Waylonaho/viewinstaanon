const INDEXNOW_HOST = 'viewinstaanon.com';
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

/**
 * Submit the first 100 unique URLs to IndexNow. Reads INDEXNOW_KEY from the
 * server environment and returns true only when the request is accepted.
 */
export async function pingIndexNow(urls: string[]): Promise<boolean> {
  const key = process.env.INDEXNOW_KEY;
  if (!key) return false;

  const urlList = Array.from(
    new Set(
      urls
        .map((value) => {
          try {
            const url = new URL(value.trim());
            if (!['http:', 'https:'].includes(url.protocol)) return null;
            if (url.hostname === `www.${INDEXNOW_HOST}`) url.hostname = INDEXNOW_HOST;
            if (url.hostname !== INDEXNOW_HOST) return null;
            return url.toString();
          } catch {
            return null;
          }
        })
        .filter((value): value is string => Boolean(value)),
    ),
  ).slice(0, 100);
  if (urlList.length === 0) return false;

  try {
    const res = await fetch(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: INDEXNOW_HOST,
        key,
        keyLocation: `https://${INDEXNOW_HOST}/${key}.txt`,
        urlList,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
