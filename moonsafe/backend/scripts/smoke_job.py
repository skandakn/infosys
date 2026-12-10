import json
import time
import urllib.request

req = urllib.request.Request(
    "http://127.0.0.1:8000/api/v1/jobs",
    data=json.dumps({"image_id": "synthetic-nac-a", "threshold_profile": "lander"}).encode(),
    headers={"Content-Type": "application/json"},
)
job = json.load(urllib.request.urlopen(req))
print("job", job)
status = job
for _ in range(30):
    status = json.load(urllib.request.urlopen(f"http://127.0.0.1:8000/api/v1/jobs/{job['job_id']}"))
    print(status["status"], status.get("error"))
    if status["status"] in ("completed", "failed"):
        break
    time.sleep(0.3)
if status["status"] == "completed":
    res = json.load(urllib.request.urlopen(f"http://127.0.0.1:8000/api/v1/jobs/{job['job_id']}/results"))
    print("dets", len(res["detections"]))
    print("cells", len(res["risk_grid"]["cells"]))
    print("cell0", res["risk_grid"]["cells"][0])
    print("pipeline", res["pipeline"])
    if res["detections"]:
        print("det0", res["detections"][0])
