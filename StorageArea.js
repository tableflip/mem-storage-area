class StorageArea {
  constructor (options) {
    this._options = options || {}
    this._store = {}
  }

  // Safe JSON parse that returns an error object instead of throwing
  _safeParse(key, jsonString) {
    try {
      return { success: true, value: JSON.parse(jsonString) };
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error));
      return { 
        success: false, 
        error: new Error(`Failed to parse stored value for key "${key}": ${err.message}. The stored data may be corrupted.`) 
      };
    }
  }

  _get (arg) {
    if (arg == null) {
      return Object.keys(this._store).reduce((res, k) => {
        const parsed = this._safeParse(k, this._store[k]);
        if (!parsed.success) {
          // Return raw value for corrupted data but log warning
          console.warn(parsed.error.message);
          res[k] = this._store[k];
        } else {
          res[k] = parsed.value;
        }
        return res
      }, {})
    }

    if (isString(arg)) {
      const res = {}
      if (this._store[arg] !== undefined) {
        const parsed = this._safeParse(arg, this._store[arg]);
        if (!parsed.success) {
          console.warn(parsed.error.message);
          res[arg] = this._store[arg];
        } else {
          res[arg] = parsed.value;
        }
      }
      return res
    }

    if (Array.isArray(arg)) {
      return arg
        .filter(isString)
        .reduce((res, key) => Object.assign(res, this._get(key)), {})
    }

    return Object.assign({}, arg, this._get(Object.keys(arg)))
  }

  get (arg) {
    return new Promise(resolve => resolve(this._get(arg)))
  }

  _set (obj) {
    Object.keys(obj).forEach((k) => {
      if (obj[k] !== undefined) {
        this._store[k] = JSON.stringify(obj[k])
      } else {
        delete this._store[k]
      }
    })
  }

  set (obj) {
    if (this._options.readOnly) {
      return Promise.reject(new Error('This storage area is read-only. Create a new StorageArea with readOnly: false to enable write operations.'))
    }

    return new Promise(resolve => {
      const oldStore = Object.assign({}, this._store)
      this._set(obj)
      resolve(oldStore)
    })
    .then((oldStore) => {
      if (!this._options.onChanged) return

      const changes = Object.keys(obj).reduce((changes, key) => {
        const parsed = this._safeParse(key, oldStore[key]);
        changes[key] = {
          oldValue: parsed.success ? parsed.value : (oldStore[key] ? this._store[key] : undefined),
          newValue: obj[key]
        }
        return changes
      }, {})

      this._options.onChanged(changes, this._options.name)
    })
  }

  _remove (arg) {
    if (Object.prototype.toString.call(arg) === '[object String]') {
      delete this._store[arg]
      return
    }

    arg.forEach((key) => this._remove(key))
  }

  remove (arg) {
    if (this._options.readOnly) {
      return Promise.reject(new Error('This storage area is read-only. Create a new StorageArea with readOnly: false to enable write operations.'))
    }

    return new Promise(resolve => {
      const oldStore = Object.assign({}, this._store)
      this._remove(arg)
      resolve(oldStore)
    })
    .then((oldStore) => {
      if (!this._options.onChanged) return

      const changes = (Array.isArray(arg) ? arg : [arg]).reduce((changes, key) => {
        const parsed = this._safeParse(key, oldStore[key]);
        changes[key] = {
          oldValue: parsed.success ? parsed.value : (oldStore[key] ? this._store[key] : undefined),
          newValue: undefined
        }
        return changes
      }, {})

      this._options.onChanged(changes, this._options.name)
    })
  }

  clear () {
    if (this._options.readOnly) {
      return Promise.reject(new Error('This storage area is read-only. Create a new StorageArea with readOnly: false to enable write operations.'))
    }

    return new Promise(resolve => {
      const oldStore = this._store
      this._store = {}
      resolve(oldStore)
    })
    .then((oldStore) => {
      if (!this._options.onChanged) return

      const changes = Object.keys(oldStore).reduce((changes, key) => {
        const parsed = this._safeParse(key, oldStore[key]);
        changes[key] = { 
          oldValue: parsed.success ? parsed.value : (oldStore[key] ? this._store[key] : undefined), 
          newValue: undefined 
        }
        return changes
      }, {})

      this._options.onChanged(changes, this._options.name)
    })
  }

  getBytesInUse () {
    // Provide a more helpful error message
    return Promise.reject(new Error('getBytesInUse() is not supported in mem-storage-area. This is a pure in-memory storage implementation. If you need byte usage tracking, consider using chrome.storage.local.getBytesInUse() in a Chrome extension context.'))
  }
}

module.exports = StorageArea

const isString = (arg) => Object.prototype.toString.call(arg) === '[object String]'
