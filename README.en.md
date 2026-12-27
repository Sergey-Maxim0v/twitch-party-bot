# Twitch Party Bot

[![Language Switch](https://img.shields.io/badge/Language-Russian%20%7C%20English-blue)](README.md)

![GitHub language count](https://img.shields.io/github/languages/count/Sergey-Maxim0v/twitch-party-bot)
![GitHub top language](https://img.shields.io/github/languages/top/Sergey-Maxim0v/twitch-party-bot)
![GitHub repo size](https://img.shields.io/github/repo-size/Sergey-Maxim0v/twitch-party-bot)
![GitHub code size in bytes](https://img.shields.io/github/languages/code-size/Sergey-Maxim0v/twitch-party-bot)
![GitHub last commit](https://img.shields.io/github/last-commit/Sergey-Maxim0v/twitch-party-bot)

![React 19](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite 8](https://img.shields.io/badge/Vite-8-orange?logo=vite)
![Tailwind v4](https://img.shields.io/badge/Tailwind-v4-teal?logo=tailwindcss)

[![Website](https://img.shields.io/badge/Website-Live-brightgreen?logo=globe)](https://sergey-maxim0v.github.io/twitch-party-bot/)
[![Deploy](https://github.com/Sergey-Maxim0v/twitch-party-bot/actions/workflows/deploy.yml/badge.svg)](https://github.com/Sergey-Maxim0v/twitch-party-bot/actions/workflows/deploy.yml)

[![GitHub license](https://img.shields.io/github/license/Sergey-Maxim0v/twitch-party-bot)](LICENSE)

---

<img src="public/screenshots/screenshot_1.png" width="70%" alt="screenshot"/>

---

**Twitch Party Bot** is a simple and intuitive tool for streamers designed to quickly gather viewers from the chat into a single party. The bot automatically manages the queue and collects players' nicknames for co-op games, saving you the trouble of doing it manually.

---

## How it works
1. **Viewers type a command** in the chat, such as `!join` (or any other custom command you set; case does not matter), and the bot automatically adds them to the list.
2. **You get a convenient dashboard** where you can see all interested viewers. You can easily add, reorder, or remove players directly via the UI.
3. **Waiting list:** You can open a pre-registration queue so that viewers can secure their spot in advance for the next game.
4. **Automated chat messages:** The bot posts updates when the queue opens, closes, gets full, or changes its lineup. Sending must be enabled in the settings — it is turned off by default.
5. **Flexible configuration:** Customize queue limits, chat commands, moderator permissions, and more.

---

## Features

* **Manual mode without sign-in:** queue, settings, and logs are available without Twitch authorization; reading and sending chat requires signing in and selecting a channel. If the session expires, you can sign in again or dismiss the modal and continue in manual mode.
* **Built-in Twitch chat:** message history, role highlighting, colored nicknames, Twitch emotes, system notifications, and deleted-message display.
* **Optional animated background:** toggle it from the profile menu; the preference is saved and adapts to the selected theme.
* **Fully localized interface (RU / EN):** switch languages from the profile menu; the initial language is detected from browser settings, and your choice is saved between sessions.
* **Logs panel:** network events, app state, queue changes, and chat command attempts (including refusals).
* **Queue management:** active roster, waiting list, history, and drag-and-drop player reordering.
* **Three UI themes:** Nord, Dim, and System.
* **Flexible settings:** player limit (`0` means no limit), custom commands, moderator permissions, cooldowns, and a ban list.
* **Subscriber modes:** subscribers-only access and subscriber priority.
* **Nickname validation:** checks nicknames for popular games and platforms — Steam, Battle.net, Riot Games, Epic Games, and more.
* **Cross-tab synchronization:** queue and settings changes appear instantly in every open browser tab.

---

## Quick Start for Streamers

You can run the application in two ways:

* **🚀 Quick Launch (Recommended):** The app is already deployed and ready to go on GitHub Pages: **[sergey-maxim0v.github.io/twitch-party-bot](https://sergey-maxim0v.github.io/twitch-party-bot/)**. Just open the link. You can set up the queue and settings without signing in; to let the bot read and send chat messages, sign in with Twitch (only chat read/send permissions are required) and select a channel.
* **🛠 Local Setup:** You can run the project locally on your machine. Clone the repository and register your application in the **[Twitch Developer Console](https://dev.twitch.tv/console)**. When registering, specify the **OAuth Redirect URL** — the address where the app will run (locally, for example, `http://localhost:5173/`; on GitHub Pages, your page URL). Then create a `.env` file in the root directory, set your Client ID (`VITE_TWITCH_CLIENT_ID=your_id`), and run the project following the instructions below.
* **🍴 Forking the project:** If you deploy your own fork to GitHub Pages, set `VITE_TWITCH_CLIENT_ID` in **Settings → Secrets and variables → Actions → Variables** — the build workflow reads it from there. Also update `base` in `vite.config.ts` (currently `/twitch-party-bot/`) to `/your-repository-name/`, otherwise static assets will not load.

---

## Install as a PWA

You can install the app from a supported browser and launch it in a separate window without the browser address bar. Use the install button in the profile menu. If the browser provides a native install prompt, the app opens it. Otherwise, the app shows a short guide for recognized platforms:

* **Android:** open the browser menu and choose the install or add-to-home-screen option.
* **iPhone/iPad:** open the Share menu and choose **Add to Home Screen**.
* **Desktop Chromium browsers:** use the install icon in the address bar (for example, Chrome, Chromium, Edge, Opera, or Brave).

Available actions depend on the browser and platform. In browsers where the app cannot provide a native install prompt or a matching guide, install controls are hidden. This only limits PWA installation: the web app itself can still work in a modern browser with WebSocket and Web Worker support. Use the published HTTPS version to install the app; local development does not exercise the production service worker.

When a new PWA version is detected, the app shows a notice; the update is applied after the next restart. PWA **offline use is not supported and is not a project goal**. The service worker caches some static app files, but this does not provide a reliable offline launch or allow the bot to work without a network connection. Signing in, retrieving the Twitch profile, and communicating with Twitch require internet access.

---

## Architecture & Design Principles

* **Custom IRC client:** a lightweight Twitch IRC implementation instead of third-party libraries — handshake, connection keep-alive, switching channels on the fly, and automatic reconnection after a network drop.
* **Stable connection:** heartbeat timers run in a Web Worker so the browser does not throttle them in an inactive tab, and a half-open connection is detected and recreated automatically.
* **Twitch OAuth sign-in:** sign-in redirects the current app context to Twitch. OAuth session data is stored in `sessionStorage` for the current browser tab or installed PWA window.
* **Modular codebase:** the logic is split into independent parts (auth, queue, notifications, settings), with infrastructure services (sockets, Twitch IRC) kept separate.
* **Faster interface startup:** the English locale and primary workspace panels load as separate modules when needed, keeping the initial production chunk smaller and avoiding the chunk-size build warning.
* **PWA build compatibility:** the service worker and manifest include the app's lazy static modules in precache and clean outdated versions during updates.
* **Recovery from failures:** if something breaks, a recovery screen with a reload button is shown instead of a blank page, and a failing panel does not take the other panels down.

---

## Limitations & Privacy

* **No backend.** The app runs entirely in the browser: the bot reads and sends messages directly through Twitch IRC. No third-party servers are involved, and no analytics or trackers are used.
* **Local data only.** The OAuth token is stored in `sessionStorage` for the current app context (browser tab or PWA window), while the queue and settings are kept in the browser's `localStorage`. Clearing site data resets everything, while logging out only clears the session.
* **If the browser blocks Web Storage** (for example, in a sandboxed iframe), the app keeps working in memory: data is not preserved between reloads, and a warning is shown.
* **Clickjacking protection.** The app does not start inside an iframe and shows a warning instead of the bot UI.
* **The bot runs only while the app is open.** This can be a browser tab or a separate installed PWA window. If you close the tab or app window, the bot will stop responding in chat; keep the app open during the stream. You can minimize it.
* **No cross-device sync.** The queue and settings are stored in the browser for this app and are not synchronized between devices.
* **Switching channels resets queue data.** The queue, waiting list, and history belong to the selected channel and are cleared when you switch channels.
* **Token lifetime.** The Twitch token expires after a limited time and is not refreshed automatically. When it expires or is revoked, the app shows a non-blocking warning and asks you to sign in again. Queue, settings, and logs remain available in manual mode; the selected channel is preserved.
* **Twitch warnings (`/warn`) are not displayed.** Warnings are delivered through Twitch web chat and EventSub, not IRC, so the app never receives them. If the account receives a warning, sending messages may be blocked until it is acknowledged on the Twitch website; the warning must be acknowledged manually in the channel's web chat. Slash commands other than `/me` are not supported in the input field and are sent as plain text.

---

## Dependencies

- **[React 19](https://react.dev) & [TypeScript](https://typescriptlang.org):** Frontend foundation built with React and TypeScript.
- **[Vite 8](https://vite.dev) and [vite-plugin-pwa](https://vite-pwa-org.netlify.app/):** Build tool, development server, and PWA manifest/service worker generation.
- **[Tailwind CSS v4](https://tailwindcss.com) & [DaisyUI v5](https://daisyui.com):** Styling stack for UI components, themes, and the design system.
- **[@dnd-kit](https://dnd-kit.com):** Primitives for drag-and-drop player reordering.
- **[ESLint](https://eslint.org) & [Simple Git Hooks](https://github.com/toplenboren/simple-git-hooks):** Static code analysis and TypeScript type checking on the pre-commit hook.

## Environment Requirements

* **Node.js 24+** (the version used in CI) and npm.
* A modern browser with WebSocket and Web Worker support.
* For local development, an app registered in the Twitch Developer Console and `VITE_TWITCH_CLIENT_ID` set in `.env`.

## Build and Run Instructions

```bash
# Install all project dependencies
npm install

# Start the local development server
npm run dev

# Run TypeScript type checking (without emitting files)
npm run typecheck

# Codebase linting
npm run lint

# Automatically fix linting errors
npm run lint:fix

# Build the optimized production application
npm run build

# Preview the locally built production app
npm run preview
```

## Project Directory Structure

```plaintext
/
├── .github/                     # GitHub Actions and CI/CD workflow configurations
├── public/                      # Static assets (icons, screenshots)
├── src/                         # Main application source code
│   ├── components/              # Global and layout UI components
│   ├── constants/               # Configuration files and constants
│   ├── features/                # Isolated business logic modules
│   │   ├── app-logs/            # Components for logging network events, app state, and queue changes
│   │   ├── auth/                # OAuth authentication module and streamer context
│   │   ├── channel-info/        # Streamer channel information
│   │   ├── locale/              # RU and EN interface languages
│   │   ├── queue/               # Queue state management and player lists
│   │   ├── queue-notification/  # Dispatcher for sending trigger notifications to chat
│   │   ├── queue-settings/      # QueueSettings configuration interface
│   │   └── pwa/                 # Install state, controls, and PWA instructions
│   ├── pwa/                     # Service worker registration
│   ├── hooks/                   # Custom reusable React hooks
│   ├── services/                # Low-level infrastructure services
│   │   ├── socket/              # WebSocket integration layer and event bus
│   │   └── twitch/              # TwitchIrcClient class and background Web Worker
│   ├── utils/                   # Shared data formatting and error reporting utilities
│   ├── App.tsx                  # Root application component
│   ├── index.css                # Global styles (Tailwind CSS v4 entry point)
│   └── main.tsx                 # React DOM mount entry point
├── eslint.config.js             # Flat ESLint configuration file
├── tsconfig.app.json            # TypeScript compiler specifications for the client app
├── vite.config.ts               # Vite bundler configuration and plugins setup
├── package.json                 # Project manifest, scripts, and dependency tree
├── README.md                    # Project description in Russian
├── README.en.md                 # Project description in English
├── TESTING.md                   # Project testing instructions
├── LICENSE                      # Project license (MIT)
```

---

Happy streaming! 🎥 Have great games! 🎮 Happy coding! 👨‍💻

---

## License

This project is licensed under the **[MIT](LICENSE)** License.
