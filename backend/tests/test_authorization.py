import pytest
from conftest import auth_header

PROTECTED = [
    ("GET", "/live-status/get-all"), 
    ("GET", "/production"), 
    ("GET", "/recipes"),
    ("DELETE", "/recipe/1"), 
    ("GET", "/settings/users"),
    ("POST", "/settings/create-new-user"), 
    ("PUT", "/auth/change-selected-password"),
]
PUBLIC_ROUTES = {("post", "/auth/login")}
HTTP_METHODS = {"get", "post", "put", "delete"}

@pytest.mark.parametrize("method,url", PROTECTED)
def test_bez_tokena_zwraca_401(client, method, url):
    assert client.request(method, url, json={}).status_code == 401

@pytest.mark.parametrize("method,url", [
    ("GET", "/recipes"), 
    ("GET", "/settings/users"),
    ("PUT", "/auth/change-selected-password")])
def test_role_without_permission_gets_403(client, method, url):
    assert client.request(method, url, json={}, headers=auth_header(1)).status_code == 403


def test_role_with_permission_ok(client, monkeypatch):
    import liveStatus.router as live_status_router
    monkeypatch.setattr(live_status_router.service, "get_live_status_data", lambda: [])
    response = client.get("/live-status/get-all", headers=auth_header(1))
    assert response.status_code == 200

def test_admin_goes_without_403_in_settings(client, monkeypatch):
    import settings.router as settings_router
    monkeypatch.setattr(settings_router.service, "get_all_users", lambda: [])
    response = client.get("/settings/users", headers=auth_header(2))
    assert response.status_code == 200

def test_endpoints_auth_working_for_logged(client):
    response = client.get("/auth/me", headers=auth_header(1))
    assert response.status_code == 200
    assert response.json()["login"] == "ObiKenob"

