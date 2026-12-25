export interface IndexedDBRegistryModule {
  id: string;
  name: string;
  version: string;
  driver: string;
  stores: string[];
  maxCapacity: string;
  zeroSpike: boolean;
}

export const INDEXED_DB_MODULE_INFO: IndexedDBRegistryModule = {
  id: 'reg_local_storage_indexeddb',
  name: 'System IndexedDB Database Driver',
  version: 'v1.0.0',
  driver: 'IndexedDB 3.0 / Web Platform',
  stores: ['system_settings', 'game_saves'],
  maxCapacity: 'Quota Managed (Multi-Gigabyte)',
  zeroSpike: true
};
