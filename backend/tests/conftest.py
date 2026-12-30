import os, sys, types
from pathlib import Path
import pytest

fake_pyodbc = types.ModuleType("pyodbc")
fake_pyodbc.Connection = object
sys.modules.setdefault("pyodbc", fake_pyodbc)
os.environ.setdefault("JWT_SECRET_KEY", "testKey")
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))
os.environ["LOG_DIR"] = ""

from fastapi.testclient import TestClient
os.environ.setdefault("DB_SERVER", "test")
os.environ.setdefault("DB_NAME", "test")
import main
from auth import dependencies
from auth.security import create_access_token
from auth import security
security.pwd_context.update(bcrypt__default_rounds=4)
from loguru import logger
logger.remove()

class FakeAuthRepository:
    def __init__(self):
        hash_ = security.hash_password("haslo123")
        self.users = {
            1: {"id": 1, "fname": "Obi", "sname": "Kenobi", "login": "ObiKenob", "password_hash": hash_},
            2: {"id": 2, "fname": "Kamil", "sname": "Slimak", "login": "OdTyluTezDziala", "password_hash": hash_},
        }
        self.pages = {1: {"/live-status"}, 2: {"/live-status", "/settings", "/recipes"}}

    def get_user_by_login(self, login):
        return next((u for u in self.users.values() if u["login"] == login), None)
    
    def update_password_hash(self, user_id, password_hash):
        self.users[user_id]["password_hash"] = password_hash

    def get_user_by_id(self, user_id):
        return self.users.get(user_id)

    def has_page_access(self, user_id, page_address):
        return page_address in self.pages.get(user_id, set())

@pytest.fixture
def client(monkeypatch):
    monkeypatch.setattr(dependencies.service, "repository", FakeAuthRepository())
    return TestClient(main.app)

@pytest.fixture
def auth_service():
    from auth.service import AuthService
    return AuthService(FakeAuthRepository())

@pytest.fixture
def loguru_messages():
    records = []
    sink_id = logger.add(lambda message: records.append(message.record), level="DEBUG")
    yield records
    logger.remove(sink_id)

def auth_header(user_id: int) -> dict:
    token = create_access_token({"sub": str(user_id), "login": "test"})
    return {"Authorization": f"Bearer {token}"}