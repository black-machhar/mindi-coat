# Mindi

## Solo (no install)
Double-click `index.html`. Solo vs bots works offline in any modern browser.

## Online rooms with friends
1. Install Node.js 18+ (https://nodejs.org)
2. In this folder run: `npm install` then `npm start`
3. Open `http://localhost:3000` on your PC.
4. For phones on the same Wi-Fi, open `http://<your-PC-IP>:3000` (find the IP with `ipconfig` on Windows or `ifconfig` on Mac/Linux).
5. To play over the internet, deploy this folder to any Node host (Render, Railway, Fly.io) and share its URL.

One person taps "Create room", the others enter the 4-letter code under "Join", and the host taps "Start game" (bots fill empty seats).
