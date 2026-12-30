from conftest import auth_header

SECRET = "LoremIpsum!04"

def matching_logs(records, level, substring):
    return [r for r in records if r["level"].name == level and substring in r["message"]]

def test_failed_login_logs_warning_without_password(client, loguru_messages):
    client.post("/auth/login", json={"login": "ObiKenob", "password": SECRET})
    assert matching_logs(loguru_messages, "WARNING", "Nieudane logowanie: login='ObiKenob' powód=złe_hasło")
    assert all(SECRET not in r["message"] and SECRET not in str(r["extra"]) for r in loguru_messages)

def test_service_logs_include_request_id_from_middleware(client, loguru_messages):
    response = client.post("/auth/login", json={"login": "nie-ma", "password": "x"})
    wpis = matching_logs(loguru_messages, "WARNING", "nieznany_login")[0]
    assert wpis["extra"]["request_id"] == response.headers["X-Request-ID"] != "-"

def test_unhandled_exception_returns_500_and_logs_error_with_traceback(client, loguru_messages, monkeypatch):
    import liveStatus.router as router
    monkeypatch.setattr(router.service, "get_live_status_data", lambda: (_ for _ in ()).throw(RuntimeError("awaria")))
    response = client.get("/live-status/get-all", headers=auth_header(1))
    assert response.status_code == 500 and response.json() == {"detail": "Wewnętrzny błąd serwera"}
    assert matching_logs(loguru_messages, "ERROR", "Nieobsłużony wyjątek")[0]["exception"] is not None
    assert "awaria" not in response.text