# Event Check-In QR (MVP)

A lightweight MVP/testing project for event check-in using attendee QR codes.

## What It Does (Current MVP)
- Create one event from web admin
- Add attendees manually from web admin
- Generate a QR payload per attendee
- Scan QR on mobile (Expo) and check attendee in
- View checked-in status in web attendee list (manual refresh)
- Prevent duplicate check-ins

## Tech Stack
- Backend: Node.js + Express + MongoDB (Mongoose)
- Web: React + Vite
- Mobile: Expo React Native

## Architecture
`Web Admin` + `Mobile Scanner` -> `Express API` -> `MongoDB`

## Local Setup

### 1) MongoDB (Docker)
Run MongoDB locally if you do not want Atlas.

```bash
docker run -d --name event-checkin-mongo -p 27017:27017 mongo:7
```

Start existing container:
```bash
docker start event-checkin-mongo
```

Stop container:
```bash
docker stop event-checkin-mongo
```

For local Mongo URI, use:
`mongodb://127.0.0.1:27017/event_checkin`

### 2) Backend
```bash
cd backend
npm install
cp .env.example .env
# edit .env (set MONGODB_URI)
npm run dev
```

Health test:
```bash
curl http://localhost:4000/health
```

### 3) Web
```bash
cd web
npm install
npm run dev
```

Open: [http://localhost:5173](http://localhost:5173)

### 4) Mobile (Expo Go)
```bash
cd mobile
npm install
npx expo start
```

Set backend base URL in:
`mobile/src/api/client.js`

Replace:
`http://<LAPTOP_LAN_IP>:4000`
with your laptop LAN IP (same Wi-Fi as phone).

Get LAN IP on macOS:
```bash
ipconfig getifaddr en0 || ipconfig getifaddr en1
```

## 2-Minute Demo Script
1. Start backend, web, mobile.
2. In web, create event.
3. Add attendee.
4. Show attendee QR on web.
5. Scan QR in Expo app.
6. Show mobile success result.
7. In web, click Refresh and show checked-in status.
8. Scan same QR again and show duplicate check-in blocked.

## Troubleshooting
- LAN IP issue: use laptop LAN IP in `mobile/src/api/client.js`, not `localhost`.
- Ports busy: check/kill processes on `4000` and `5173`.
- Docker Mongo not running: `docker start event-checkin-mongo`.
- Camera permission denied: enable camera access in phone settings for Expo Go.
- Backend unreachable from phone: test `http://<LAN_IP>:4000/health` in phone browser.

## Future Improvements
- Authentication and role-based access
- CSV attendee import
- Real-time attendee status updates
- Multi-event support
- Signed QR payloads / stronger anti-tamper checks
- Deployment pipeline (CI/CD + hosted environments)
