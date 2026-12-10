# MoonSafe

Screening aid for boulder hazard review on LRO LROC NAC (or NAC-like) imagery. It is **not** a landing-safety guarantee.

Model weights, detection accuracy, geolocation precision, and physical boulder height are **planned until implemented and measured**. Unvalidated numbers in the UI are labeled illustrative.

## Stack

- Frontend: React, Vite, TypeScript, Tailwind CSS, Leaflet
- Backend: FastAPI
- Imagery: OpenCV, Pillow, optional Rasterio
- Detection: Ultralytics YOLO when a boulder-trained weights file is present; otherwise an unvalidated OpenCV candidate finder
- 3D: React Three Fiber is not used unless a real elevation raster is attached to the image

## Run locally

```bash
# API (from moonsafe/backend)
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload --port 8000

# Site (from moonsafe/frontend)
npm install
npm run dev
```

Open http://localhost:5173. The Vite dev server proxies `/api` to port 8000.

## Honesty rules

- Missing ground sample distance → sizes stay `null`, coordinates stay `image_px`, risk cells are `uncertain`.
- Missing lunar transform → do not emit Earth lon/lat or GeoJSON as map-ready lunar coordinates.
- YOLO is used only when `backend/models/yolov8-boulders.pt` exists. A COCO-pretrained detector is never used as a boulder model.
- Risk thresholds are configurable. Default lander/rover values are **illustrative and unvalidated**.
