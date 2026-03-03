/**
 * Type definitions for mem-storage-area
 * A WebExtension like StorageArea in memory
 */

export interface StorageAreaOptions {
  name?: string
  readOnly?: boolean
  onChanged?: (changes: Changes, areaName: string) => void
}

export interface ChangeObject<T = unknown> {
  oldValue?: T
  newValue?: T
}

export interface Changes {
  [key: string]: ChangeObject
}

export interface StorageGetArgument {
  [key: string]: unknown
}

export interface Emitter {
  addListener: (listener: (changes: Changes, areaName: string) => void) => Emitter
  removeListener: (listener: (changes: Changes, areaName: string) => void) => Emitter
  hasListener: (listener: (changes: Changes, areaName: string) => void) => boolean
}

export interface StorageArea {
  get (): Promise<{ [key: string]: unknown }>
  get (keys: string): Promise<{ [key: string]: unknown }>
  get (keys: string[]): Promise<{ [key: string]: unknown }>
  get (defaults: StorageGetArgument): Promise<{ [key: string]: unknown }>
  set (obj: { [key: string]: unknown }): Promise<{ [key: string]: unknown }>
  remove (key: string): Promise<{ [key: string]: unknown }>
  remove (keys: string[]): Promise<{ [key: string]: unknown }>
  clear (): Promise<{ [key: string]: unknown }>
  getBytesInUse (): Promise<number>
}

export interface Storage {
  local: StorageArea
  sync: StorageArea
  managed: StorageArea
  onChanged: Emitter
}

declare const memStorage: Storage
export default memStorage
