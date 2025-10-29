# Vue.js Base App

A minimal Vue.js application with Vite build tool.

## Features

- **Vue 2** - Progressive JavaScript framework
- **Vue Router** - Official router for Vue.js
- **Vuex** - State management
- **Vite** - Next generation frontend build tool

## Getting Started

### Requirements

- **Node.js >= 16.0.0** (LTS version 18.x or 20.x recommended)
- npm >= 7.0.0

**Recommended Node.js versions:**
- Node.js 18.x (LTS) - Currently recommended
- Node.js 20.x (LTS) - Latest stable
- Node.js 16.x (EOL soon) - Minimum required

### Installation

1. Check your Node.js version:
```bash
node --version
```

2. If using nvm (Node Version Manager), switch to the correct version:
```bash
nvm use
```

3. Install dependencies:
```bash
npm install
```

4. Fix security vulnerabilities (tùy chọn):
```bash
npm audit fix
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── views/
│   └── Home.vue       # Home page component
├── store/
│   ├── app.js         # Vuex store module
│   └── index.js       # Store configuration
├── router/
│   ├── index.js       # Router configuration
│   └── paths.js       # Route definitions
├── App.vue            # Root component
└── main.js            # Application entry point
```

## Adding New Features

This is a clean base to start building your application. You can:

1. Add new routes in `src/router/paths.js`
2. Create new components in `src/views/` or `src/components/`
3. Extend Vuex store in `src/store/app.js` or create new modules
4. Add plugins and dependencies as needed

## License

MIT
