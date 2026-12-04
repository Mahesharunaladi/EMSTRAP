# EmSTraP — Emergency Medical Services & Ambulance Booking Platform

EmSTraP is a full-stack emergency response and private ambulance booking platform with dedicated portals for Citizens, Ambulance Drivers (Government & Private), Police Command, and Hospital ER teams.

## Architecture & Top-Level Directories

- `backend/` — Node.js + Express + Socket.IO + MongoDB Atlas dual-database API (`EMSTRAP-Emergency` & `EMSTRAP-Booking`)
- `frontend/` — React + Vite + Tailwind CSS mobile & web portal (Citizen, Driver, and Police Mobile)
- `police-web/` — Standalone Police Command Web Portal
- `hospital-web/` — Standalone Hospital ER & Trauma Command Web Portal
- `android/` — Android native WebView/Compose wrapper with `user`, `driver`, and `police` product flavors

---

## Local Development Setup

### 1. Backend API & Socket.IO Server (`backend/`)
```bash
cd backend && npm install && npm run dev
```

### 2. Mobile & User/Driver/Police Frontend (`frontend/`)
```bash
cd frontend && npm install && npm run dev
```

### 3. Police Web Command Portal (`police-web/`)
```bash
cd police-web && npm install && npm run dev
```
- **Login Credentials:** `police.hq@emstrap.gov.in` / `Police@123`

### 4. Hospital Web ER Portal (`hospital-web/`)
```bash
cd hospital-web && npm install && npm run dev
```
- **Login Credentials:** `hospital.hq@emstrap.gov.in` / `Hospital@123`

---

## Building the Android APKs

```bash
cd frontend && npm run build
cd ../android && ./gradlew assembleDebug
```

Or use the root build script to assemble all 3 flavor APKs (`EmSTraP-User.apk`, `EmSTraP-Driver.apk`, `EmSTraP-Police.apk`):
```bash
./build-apk.sh
```
