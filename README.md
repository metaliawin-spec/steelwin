# WINPRO / StyloBuild BMS

Windows Calculation, Quotation & Enterprise Management System.

---

## 🚀 How to Run the Application

This project requires a running backend server to handle database APIs, employee management, and configuration persistence.

### Option 1: Double-Click Launcher (Recommended for Windows)
Simply double-click:
```
start.bat
```
This automatically boots the server at `http://localhost:3000/` and launches your default browser.

---

### Option 2: Run via Terminal

In PowerShell or Command Prompt, run:
```bash
node server.js
```
or:
```bash
npm start
```
Then open [http://localhost:3000](http://localhost:3000) in your browser.

> **Note on PowerShell `npm.ps1` Execution Policy Error**:
> If you see `npm.ps1 cannot be loaded because running scripts is disabled on this system`, use:
> ```bash
> node server.js
> ```
> or
> ```bash
> npm.cmd start
> ```

---

### Option 3: Direct File Open (`file://`)
If opening `index.html` directly in the browser without a server running:
- The interface loads with demo data and standalone calculation features.
- Backend APIs (`/api/*`) require the Node server (`node server.js`) to sync and persist data to disk.
- To re-bundle changes after editing module scripts, run:
  ```bash
  node scripts/bundle.js
  ```
