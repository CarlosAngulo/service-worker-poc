# Angular PWA & Service Worker PoC

This project is a Proof of Concept (PoC) designed to demonstrate the **Offline** and **Caching** capabilities of Angular using Service Workers (`@angular/pwa`).

The application demonstrates how to cache:
1.  **App Shell**: HTML, CSS, and base JS (*App Shell* architecture).
2.  **Assets**: Local and external images.
3.  **Data (API)**: JSON responses from external APIs.
4.  **Lazy Loading vs Cache**: The difference between a cached module and one that requires an active connection.

## 🚀 How to Run the PoC

Unlike a standard Angular project, Service Workers **do not fully work in development mode** (`ng serve`). You must build the application and serve it as a production artifact.

### 1. Prerequisites
You will need a lightweight web server. We recommend `http-server`. If you don't have it, install it globally or use `npx`:

```bash
npm install -g http-server
```

### 2. Build the Application
Generate the production files (this creates the `dist/` folder and the Service Worker manifest):

```bash
npm run build
```

### 3. Serve the Application
Run the server pointing to the compiled folder:

```bash
http-server dist/angular-pwa/browser
```
*(Or use `npx http-server dist/angular-pwa/browser` if not installed globally)*.

Open your browser at the indicated URL (usually `http://127.0.0.1:8080`).

---

## 🧪 Tests to Perform

### A. Verify Service Worker Installation
1.  Open **Developer Tools** (F12 or Right Click > Inspect).
2.  Go to the **Application** tab > **Service Workers**.
3.  You should see a registered SW with status **Active** and **Running**.

### B. Assets Test (Images)
1.  On the home page, you will see two images:
    *   **Assets Cached Image**: Local Angular logo (cached by `assetGroups`).
    *   **External Cached Image**: Image from an external URL (cached by `dataGroups`).
2.  Check the **Offline** box in the *Service Workers* tab (or disconnect your internet).
3.  Refresh the page (`F5`).
4.  **Expected Result**: Both images should load perfectly without a connection.

### C. Module Test (Lazy Loading + API Cache)
The application has two buttons leading to Lazy Loaded modules:

1.  **Go to Cached Module** (`/cached`):
    *   Loads data from `jsonplaceholder.typicode.com/users`.
    *   This URL is configured in `ngsw-config.json` with the `performance` strategy.
    *   **Offline Test**: Enter while **Offline**. You should see the user card loaded from the cache.

2.  **Go to Online-Only Module** (`/online`):
    *   Loads data from `jsonplaceholder.typicode.com/posts`.
    *   This URL is **NOT** configured in the Service Worker.
    *   **Offline Test**: Enter while **Offline**. You should see a red error message: *"Connection Failed"*, demonstrating that this section requires mandatory internet access.

## 📂 Key Configuration
All the magic happens in `ngsw-config.json`:
*   `assetGroups`: Defines static files (JS, CSS, local images).
*   `dataGroups`: Defines external API routes and caching strategies (`performance` vs `freshness`).

Enjoy! 🚀

## 🛠️ Development & Modifications

This project is built with **Angular**. You can modify the source code as you would with any standard Angular application.

1.  **Install Dependencies**: Run `npm install` to set up your environment.
2.  **Make Changes**: Edit the files in `src/`.
3.  **View Results**: To test your changes with the Service Worker active, you must rebuild the project using `npm run build` and follow the *Serve the Application* steps described above.
