export * from '../Indexed_DB/General';

export interface LocalStorageRegistryCatalog {
  modules: string[];
  totalDrivers: number;
  offlineReady: boolean;
}

export const LOCAL_STORAGE_CATALOG: LocalStorageRegistryCatalog = {
  modules: ['IndexedDB', 'LocalStorage', 'MemoryCache'],
  totalDrivers: 3,
  offlineReady: true
};
