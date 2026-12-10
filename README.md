# Infosys Springboard Course & Certificate Mobile Web App

Interactive mobile-first web experience replicating the email-to-course-to-certificate flow for **Infosys Springboard**.

## Quick Start (Local + Mobile on Same Wi-Fi)

```bash
npm install
npm run build
npm start
```

When started, the server prints both your local URL (`http://127.0.0.1:8090`) and your Wi-Fi/LAN URL (e.g. `http://<YOUR-IP>:8090`) so you can open it directly on mobile.

## Routes

- `/` — Website landing sequence (Skeleton loader -> App shell -> Digital Assistant robot intro -> Course Details page)
- `/email` — Simulated email notification view with clickable `here` link
- `/certificate` — Interactive A4 Landscape Certificate Viewer with live QR verification link
- `/verify/:id` — Certificate verification page opened by scanning the certificate QR code
- `/customize` — Optional form to customize recipient name, course title, and dates
- `/api/certificate.pdf` — Server-generated A4 Landscape PDF certificate download
