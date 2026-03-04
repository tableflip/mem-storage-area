# mem-storage-area

[![npm version](https://img.shields.io/npm/v/mem-storage-area)](https://npmjs.com/package/mem-storage-area)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![Discord](https://img.shields.io/badge/Discord-Zovo-blueviolet.svg?logo=discord)](https://discord.gg/zovo)
[![Website](https://img.shields.io/badge/Website-zovo.one-blue)](https://zovo.one)
[![GitHub Stars](https://img.shields.io/github/stars/theluckystrike/mem-storage-area?style=social)](https://github.com/theluckystrike/mem-storage-area)

> A WebExtension-like StorageArea in memory — for testing browser extensions and building in-memory storage fallbacks.

Part of the [Zovo](https://zovo.one) developer tools family.

## About

This is a fork of [tableflip/mem-storage-area](https://github.com/tableflip/mem-storage-area) with additional features and TypeScript support. Provides a pure in-memory implementation of the Chrome/Firefox `browser.storage` API for testing extension code without requiring a browser environment.

## Install

```bash
npm install mem-storage-area
```

## Usage

```js
const storage = require('mem-storage-area')

storage.onChanged.addListener((changes, areaName) => {
  console.log(`storage.${areaName} changed: ${changes}`)
})

await storage.local.set({ foo: 'bar' })

console.log(await storage.local.get('foo')) // { foo: 'bar' }

// also storage.sync and read-only storage.managed
```

### Advanced

You can access the Storage, StorageArea and Emitter objects:

```js
// If you need another storage - { local, sync, managed, onChanged }
const Storage = require('mem-storage-area/Storage')
const storage = new Storage()

// If you need an emitter
const Emitter = require('mem-storage-area/Emitter')
const onChanged = new Emitter()
// onChanged.addListener, onChanged.removeListener, onChanged.hasListener etc.
// To emit, call onChanged(arg0, arg1...)

// If you need a storage area (with optional emitter)
const StorageArea = require('mem-storage-area/StorageArea')
const area = new StorageArea({ name: 'myArea', onChanged, readOnly: false })
```

## API

See [MDN storage API docs](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/storage)

## Features

- ✅ Full `chrome.storage` API compatibility
- ✅ In-memory storage for testing
- ✅ Supports `local`, `sync`, and `managed` areas
- ✅ `onChanged` event listeners
- ✅ TypeScript support

## Use Cases

- **Testing**: Unit test your extension code without Chrome/Firefox
- **Development**: Quick prototyping without browser APIs
- **Fallback**: Use as an in-memory fallback when storage is unavailable

## Related Zovo Repositories

- [chrome-storage-plus](https://github.com/theluckystrike/chrome-storage-plus) - Type-safe storage wrapper with schema validation
- [webext-reactive-store](https://github.com/theluckystrike/webext-reactive-store) - Reactive state store for extensions
- [awesome-chrome-extensions-dev](https://github.com/theluckystrike/awesome-chrome-extensions-dev) - Curated list of Chrome extension development resources

## Zovo Chrome Extensions

- [Zovo Tab Manager](https://chrome.google.com/webstore/detail/zovo-tab-manager) - Manage tabs efficiently
- [Zovo Focus](https://chrome.google.com/webstore/detail/zovo-focus) - Block distractions
- [Zovo Permissions Scanner](https://chrome.google.com/webstore/detail/zovo-permissions-scanner) - Check extension privacy grades

Visit [zovo.one](https://zovo.one) for more information.

## Contribute

Feel free to dive in! [Open an issue](https://github.com/theluckystrike/mem-storage-area/issues/new) or submit PRs.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

[MIT](LICENSE) © Alan Shaw - Fork maintained by [Zovo](https://zovo.one)

---

*Built by [Zovo](https://zovo.one) - Privacy-first Chrome extensions and developer tools.*
