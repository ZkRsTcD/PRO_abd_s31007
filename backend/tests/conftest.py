import os, sys, types
from pathlib import Path
import pytest

sys.modules.setdefault("pyodbc", types.ModuleType("pyodbc"))
os.environ.setdefault("JWT_SECRET_KEY", "testKey")
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from fastapi.testclient import TestClient
import main
from auth import dependencies
from auth.security import create_access_token

class FakeAuthRepository:
    def __init__(self):
        self.users = {
            1: {"id": 1, "fname": "Obi", "sname": "Kenobi", "login": "ObiKenob", "password_hash": "xxxxxxxxxx"},
            2: {"id": 2, "fname": "Kamil", "sname": "Slimak", "login": "OdTyluTezDziala", "password_hash": "xxxxxxxxxx"},
        }
        self.pages = {1: {"/live-status"}, 2: {"/live-status", "/settings", "/recipes"}}

    def get_user_by_id(self, user_id):
        return self.users.get(user_id)

    def has_page_access(self, user_id, page_address):
        return page_address in self.pages.get(user_id, set())

@pytest.fixture
def client(monkeypatch):
    monkeypatch.setattr(dependencies.service, "repository", FakeAuthRepository())
    return TestClient(main.app)

def auth_header(user_id: int) -> dict:
    token = create_access_token({"sub": str(user_id), "login": "test"})
    return {"Authorization": f"Bearer {token}"}