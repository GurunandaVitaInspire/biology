// Registers the offline helper and lets a page ask it to save the whole app.
export function registerSW() {
  if (!('serviceWorker' in navigator) || import.meta.env.DEV) return;
  addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

export async function saveOffline(onProgress) {
  if (!('serviceWorker' in navigator)) throw new Error('unsupported');
  const reg = await navigator.serviceWorker.ready;
  const sw = reg.active;
  if (!sw) throw new Error('not ready');
  return new Promise((resolve, reject) => {
    const ch = new MessageChannel();
    ch.port1.onmessage = (e) => {
      if (e.data.error) reject(new Error(e.data.error));
      else if (e.data.finished) resolve();
      else onProgress && onProgress(e.data.done, e.data.total);
    };
    sw.postMessage('precache', [ch.port2]);
  });
}

export const isOfflineSaved = () => {
  try {
    return localStorage.getItem('bio-offline') === '1';
  } catch (_) {
    return false;
  }
};
export const markOfflineSaved = () => {
  try {
    localStorage.setItem('bio-offline', '1');
  } catch (_) {}
};
