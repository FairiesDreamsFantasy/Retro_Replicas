export * from '../Indexed_DB/General';

export interface LocalStorageMetadata {
  storageType: 'IndexedDB' | 'LocalStorage' | 'SessionStorage';
  quotaEstimateMB?: number;
  persistenceLevel: 'durable' | 'transient';
}

export const getStorageMetadata = async (): Promise<LocalStorageMetadata> => {
  let quota = 50;
  if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.estimate) {
    try {
      const estimate = await navigator.storage.estimate();
      if (estimate.quota) {
        quota = Math.round(estimate.quota / (1024 * 1024));
      }
    } catch {
      // fallback
    }
  }
  return {
    storageType: 'IndexedDB',
    quotaEstimateMB: quota,
    persistenceLevel: 'durable'
  };
};
