import pytest
from fakes import FakeCursor, FakeConnection
from production.repository import ProductionRepository
from recipes.repository import RecipeRepository

def production(rows=None, columns=None):
    cursor = FakeCursor(rows=rows, columns=columns)
    repo = ProductionRepository()
    repo.get_connection = lambda: FakeConnection(cursor)
    return repo, cursor

PAYLOAD = "x'; DROP TABLE Recipe;--"

def test_content_from_user_never_never_ends_up_in_SQL_text():
    repo, cursor = production()
    repo.get_production(worksNo=PAYLOAD, partNo=PAYLOAD, search=PAYLOAD)
    sql, params = cursor.executed[-1]
    assert "DROP TABLE" not in sql
    assert params.count(PAYLOAD) == 2
    assert params.count(f"%{PAYLOAD}%") == sql.count("LIKE ?") > 0

def test_insert_rollback_and_connection_close_on_error():
    cursor = FakeCursor(rows=[(5,)], fail_on="INSERT")
    repo = RecipeRepository(); connection = FakeConnection(cursor); repo.get_connection = lambda: connection
    with pytest.raises(RuntimeError):
        repo.create({"name": "Nowa"})
    assert connection.rolled_back and connection.closed and not connection.committed