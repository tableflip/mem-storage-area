/**
 * TypeScript type definitions for mem-storage-area
 * https://www.npmjs.com/package/mem-storage-area
 * 
 * A WebExtension like StorageArea in memory
 */

export interface StorageAreaOptions {
  /** Name of the storage area (e.g., 'local', 'sync', 'managed') */
  name?: string;
  /** Whether the storage area is read-only */
  readOnly?: boolean;
  /** Callback for changes to the storage area */
  onChanged?: (changes: Record<string, StorageChange>, areaName: string) => void;
}

export interface StorageChange {
  /** The old value of the item, if it existed */
  oldValue?: unknown;
  /** The new value of the item, if it exists */
  newValue?: unknown;
}

/**
 * StorageArea - A WebExtension like StorageArea in memory
 * 
 * Implements the Chrome Storage API for in-memory storage
 */
export class StorageArea {
  constructor(options?: StorageAreaOptions);
  
  /**
   * Gets one or more items from storage.
   * 
   * @param keys - A single key to get, an array of keys to get, 
   *                or a defaults object (keys with default values)
   * @returns Promise resolving to an object with the requested keys and values
   * 
   * @example
   * // Get all items
   * const all = await storage.local.get();
   * 
   * @example
   * // Get single key
   * const { foo } = await storage.local.get('foo');
   * 
   * @example
   * // Get multiple keys
   * const { foo, bar } = await storage.local.get(['foo', 'bar']);
   * 
   * @example
   * // Get with defaults
   * const { foo = 'default' } = await storage.local.get({ foo: 'default' });
   */
  get(keys?: string | string[] | Record<string, unknown>): Promise<Record<string, unknown>>;
  
  /**
   * Sets one or more items in storage.
   * 
   * @param items - An object containing key-value pairs to set
   * @returns Promise resolving when the items are set
   * 
   * @example
   * await storage.local.set({ foo: 'bar' });
   * await storage.local.set({ foo: 'bar', baz: 'qux' });
   */
  set(items: Record<string, unknown>): Promise<void>;
  
  /**
   * Removes one or more items from storage.
   * 
   * @param keys - A single key or array of keys to remove
   * @returns Promise resolving when the items are removed
   * 
   * @example
   * // Remove single key
   * await storage.local.remove('foo');
   * 
   * @example
   * // Remove multiple keys
   * await storage.local.remove(['foo', 'bar']);
   */
  remove(keys: string | string[]): Promise<void>;
  
  /**
   * Removes all items from storage.
   * 
   * @returns Promise resolving when storage is cleared
   * 
   * @example
   * await storage.local.clear();
   */
  clear(): Promise<void>;
  
  /**
   * Gets the amount of storage space used by this storage area.
   * Note: This is not implemented and will always reject.
   * 
   * @returns Promise that rejects with an error
   */
  getBytesInUse(): Promise<number>;
}

/**
 * Change listener callback function
 */
export type StorageChangeListener = (changes: Record<string, StorageChange>, areaName: string) => void;

/**
 * Emitter for storage change events
 */
export interface StorageEmitter {
  /**
   * Add a listener for storage changes
   * 
   * @param listener - Function to call when storage changes
   * @returns The emitter for chaining
   */
  addListener(listener: StorageChangeListener): StorageEmitter;
  
  /**
   * Remove a listener for storage changes
   * 
   * @param listener - Function to remove
   * @returns The emitter for chaining
   */
  removeListener(listener: StorageChangeListener): StorageEmitter;
  
  /**
   * Check if a listener is registered
   * 
   * @param listener - Function to check
   * @returns True if the listener is registered
   */
  hasListener(listener: StorageChangeListener): boolean;
  
  /**
   * Call all registered listeners
   * (For internal use, called when storage changes)
   */
  (changes: Record<string, StorageChange>, areaName: string): void;
}

/**
 * Storage - Factory function that creates local, sync, and managed storage areas
 * 
 * @returns An object with local, sync, managed storage areas and an onChanged emitter
 * 
 * @example
 * import Storage from 'mem-storage-area';
 * 
 * const storage = Storage();
 * 
 * // Use local storage
 * await storage.local.set({ foo: 'bar' });
 * const { foo } = await storage.local.get('foo');
 * 
 * // Use sync storage
 * await storage.sync.set({ setting: true });
 * 
 * // Use managed storage (read-only)
 * const managed = await storage.managed.get();
 * 
 * // Listen for changes
 * storage.onChanged.addListener((changes, areaName) => {
 *   console.log('Storage changed:', changes, 'in', areaName);
 * });
 */
export interface Storage {
  /** Local storage area - persists in memory for the lifetime of the Storage instance */
  local: StorageArea;
  
  /** Sync storage area - same API as local, intended for syncing */
  sync: StorageArea;
  
  /** Managed storage area - read-only storage for system-wide settings */
  managed: StorageArea;
  
  /** Emitter for storage change events across all areas */
  onChanged: StorageEmitter;
}

declare function createStorage(): Storage;

export default createStorage;
