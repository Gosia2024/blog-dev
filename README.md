

# 🧑‍💻 My Developer Blog

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

---

## 📘 Repository Description

This repository hosts a developer blog built with Docusaurus. It includes tools and scripts for creating, managing, and deploying static web content. The software supports:

- Rapid local development
- Customizable theming
- Seamless deployment to platforms like GitHub Pages or NGINX

---

## 🧭 Table of Contents

- [Quickstart](#quickstart)
- [Repository Structure](#repository-structure)
- [Deployment](#deployment)
  - [Deploy to GitHub Pages](#deploy-to-github-pages)
  - [Deploying using NGINX](#deploying-using-nginx)

---

## 🚀 Quickstart

### 🔧 Prerequisites

- Node.js (v16 or later recommended)
- pnpm (recommended package manager)
- Docker (only if deploying with NGINX)

---

### 🛠 Installation

```bash
pnpm install
````

---

### 🧪 Local Development

```bash
pnpm start
```

This command starts a local development server and opens a browser window. Most changes are reflected live without restarting the server.

---

### 🏗 Build

```bash
pnpm build
```

This command generates static content into the `build/` directory. The output can be served using any static hosting service.

---

## 📁 Repository Structure

```
dev-blog-template/
├── blog/                  # Markdown files for blog posts
├── docs/                  # Markdown files for documentation
├── src/                   # Custom React components, CSS, JS
├── static/                # Static assets (images, icons, etc.)
├── build/                 # Generated static site after build
├── sidebars.ts            # Sidebar structure for docs
└── docusaurus.config.ts   # Main configuration file
```

### ➕ Adding Content

* Add documentation files to the `docs/` folder.
* Add blog posts to the `blog/` folder.
* No extra configuration required — Docusaurus handles it automatically.

---

## 🚢 Deployment

### 📦 Deploy to GitHub Pages

To deploy using SSH:

```bash
USE_SSH=true pnpm deploy
```

To deploy without SSH:

```bash
GIT_USER=<your-github-username> pnpm deploy
```

This command builds the website and pushes it to the `gh-pages` branch of your repository.

---

### 🐳 Deploying using NGINX

To deploy the site using **NGINX and Docker**, follow the standard approach:

1. Run `pnpm build` to generate the `build/` folder.
2. Use a Docker container with NGINX configured to serve files from `build/`.

For a complete guide, refer to the official Docusaurus + Docker deployment documentation or create a custom `Dockerfile` using NGINX.

---
Oczywiście! Poniżej masz zaktualizowaną sekcję **Quickstart** do swojego `README.md`, z uwzględnieniem obu opcji: `npm` i `pnpm`.

---



## 🚀 Quickstart

### 🔧 Prerequisites

- Node.js (v16 lub nowszy)
- pnpm (zalecane) lub npm
- Docker (tylko jeśli wdrażasz przez NGINX)

---

### 🛠 Instalacja

Wejdź do folderu projektu:

```bash
cd dev-blog-template
````

Zainstaluj zależności:

```bash
pnpm install
```

Jeśli nie masz `pnpm`, użyj:

```bash
npm install
```

---

### 🧪 Uruchomienie lokalne

```bash
pnpm start
```

lub (jeśli używasz npm):

```bash
npm run start
```

Ta komenda uruchamia lokalny serwer developerski i automatycznie otwiera stronę w przeglądarce. Większość zmian jest widoczna od razu, bez restartowania serwera.

```

---




