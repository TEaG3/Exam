const DB_NAME = "whiteboard_machines_offline_v1";
const STORE_NAME = "audio_clips";

function openAudioDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Failed to open IndexedDB"));
  });
}

export function makeAudioKey(sceneId: string, voiceName: string): string {
  return `${sceneId}::${voiceName}`;
}

export async function getOfflineAudio(
  sceneId: string,
  voiceName: string
): Promise<ArrayBuffer | null> {
  try {
    const db = await openAudioDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(makeAudioKey(sceneId, voiceName));
      req.onsuccess = () => {
        const res = req.result;
        resolve(res instanceof ArrayBuffer ? res : null);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function saveOfflineAudio(
  sceneId: string,
  voiceName: string,
  wavBuffer: ArrayBuffer
): Promise<void> {
  try {
    const db = await openAudioDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      // Store a clean copy so detached buffers never fail
      const copy = wavBuffer.slice(0);
      store.put(copy, makeAudioKey(sceneId, voiceName));
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Best-effort offline cache
  }
}

export async function countOfflineAudioForVoice(
  sceneIds: string[],
  voiceName: string
): Promise<number> {
  try {
    const db = await openAudioDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAllKeys();
      req.onsuccess = () => {
        const keys = new Set((req.result as string[]) ?? []);
        let count = 0;
        for (const id of sceneIds) {
          if (keys.has(makeAudioKey(id, voiceName))) {
            count += 1;
          }
        }
        resolve(count);
      };
      req.onerror = () => resolve(0);
    });
  } catch {
    return 0;
  }
}

export async function clearAllOfflineAudio(): Promise<void> {
  try {
    const db = await openAudioDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Ignore
  }
}
