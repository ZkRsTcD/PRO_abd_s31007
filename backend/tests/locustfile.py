from locust import HttpUser, task, between
import os

class User(HttpUser):
    wait_time = between(1, 5)

    def on_start(self):
        login = os.getenv("LOCUST_LOGIN", "perf")
        password = os.getenv("LOCUST_PASSWORD", "<hasło>")
        r = self.client.post("/auth/login", json={"login": login, "password": password})
        if r.status_code != 200:
            raise RuntimeError(f"Login failed: {r.status_code} {r.text}")
        data = r.json()
        token = data.get("token") or data.get("access_token")
        self.client.headers["Authorization"] = f"Bearer {token}"

    @task(6)
    def live_status(self):
        self.client.get("/live-status/get-all")

    @task(2)
    def production(self):
        self.client.get("/production")

    @task(1)
    def scrap_report(self):
        self.client.get("/scrap/report-data", params={
            "from_date": "2025-10-25", "to_date": "2025-10-25",
            "mode": "Machine"})

    @task(1)
    def stoppage_report(self):
        self.client.get("/stoppage/report-data", params={"mode": "Reason"})