import os
import sys
from pathlib import Path

import pytest

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "src"))
os.environ.setdefault("JWT_SECRET_KEY", "integration-test-key")
os.environ["LOG_DIR"] = ""

if "pyodbc" in sys.modules and not hasattr(sys.modules["pyodbc"], "connect"):
    del sys.modules["pyodbc"]
import pyodbc

pyodbc.pooling = False 

from fastapi.testclient import TestClient

import database
import main
from auth import security

database.pyodbc = pyodbc
security.pwd_context.update(bcrypt__default_rounds=4)

TEST_DB = "SCADA_IntegrationTest"
PASSWORD = "Haslo10"


def connection_string(db_name):
    driver = os.getenv("TEST_DB_DRIVER", "ODBC Driver 18 for SQL Server")
    server = os.getenv("TEST_DB_SERVER", r"(localdb)\MSSQLLocalDB")
    base = f"Driver={{{driver}}};Server={server};Database={db_name};TrustServerCertificate=yes;"
    user = os.getenv("TEST_DB_USER")
    if not user:
        return base + "Trusted_Connection=yes;"
    password = os.getenv("TEST_DB_PASSWORD", "").replace("}", "}}")
    return base + f"UID={user};PWD={{{password}}};"


def run_script(db_name, *statements):
    connection = pyodbc.connect(connection_string(db_name), autocommit=True, timeout=10)
    try:
        cursor = connection.cursor()
        for statement in statements:
            cursor.execute(statement)
            while cursor.nextset():
                pass
    finally:
        connection.close()


DROP = f"""IF DB_ID('{TEST_DB}') IS NOT NULL
BEGIN
    ALTER DATABASE {TEST_DB} SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE {TEST_DB};
END"""


@pytest.fixture(scope="session")
def test_database():
    run_script("master", DROP, f"CREATE DATABASE {TEST_DB} COLLATE Polish_CI_AS")
    run_script(TEST_DB, (HERE / "schema.sql").read_text(encoding="utf-8"))
    yield TEST_DB
    run_script("master", DROP)


@pytest.fixture(scope="session")
def password_hash():
    return security.hash_password(PASSWORD)


@pytest.fixture(autouse=True)
def fresh_data(test_database, password_hash, monkeypatch):
    tables = ["SetupInspection", "QualityInspection", "ScrapRaport", "AlarmRaport", "MachineWorkCycle",
              "Recipe", "Menu_Role", "[User]", "Menu", "Role", "Machine", "Stops", "Scrap", "Alarms",
              "Visualization"]
    seed = (HERE / "seed.sql").read_text(encoding="utf-8").replace("{HASH}", password_hash)
    run_script(test_database, "".join(f"DELETE FROM {t};\n" for t in tables), seed)
    monkeypatch.setattr(database, "connection_string", connection_string(test_database))


@pytest.fixture
def query():
    #odczyt z bazy
    def run(sql, *params):
        connection = database.get_connection()
        try:
            return [tuple(row) for row in connection.cursor().execute(sql, *params).fetchall()]
        finally:
            connection.close()
    return run


@pytest.fixture
def execute(test_database):
    #Symulacja SCADy
    return lambda sql: run_script(test_database, sql)


@pytest.fixture
def client():
    return TestClient(main.app)


@pytest.fixture
def login_as(client):
    def login(login, password=PASSWORD):
        response = client.post("/auth/login", json={"login": login, "password": password})
        assert response.status_code == 200, response.text
        return {"Authorization": f"Bearer {response.json()['token']}"}
    return login


@pytest.fixture
def admin(login_as):
    return login_as("admin")
