import sqlite3
import pytest
from scrap.repository import ScrapRepository
from sqlite_adapter import SqliteConnection

SCHEMA = """
CREATE TABLE Machine(id INTEGER PRIMARY KEY, machine_code TEXT);
CREATE TABLE "User"(id INTEGER PRIMARY KEY, fname TEXT, sname TEXT);
CREATE TABLE MachineWorkCycle(id INTEGER PRIMARY KEY, Machine_id INT, User_id INT, timestart TEXT, worksorder TEXT, partnum TEXT, quantity INT);
CREATE TABLE Scrap(id INTEGER PRIMARY KEY, reason TEXT);
CREATE TABLE ScrapRaport(id INTEGER PRIMARY KEY, MachineWorkCycles_id INT, Scrap_id INT, User_id INT, timestart TEXT, quantity INT);
"""

@pytest.fixture
def scrap_repository():
    db = sqlite3.connect(":memory:")
    db.executescript(SCHEMA + """
        INSERT INTO Machine VALUES (1,'M01'),(2,'M02');
        INSERT INTO [User] VALUES (1,'Obi','Kenobi');
        INSERT INTO Scrap VALUES (1,'Pęknięcie'),(2,'Wymiar');
        INSERT INTO MachineWorkCycle VALUES
            (1,1,1,'2026-11-01 08:00','W1','P1',100), 
            (2,1,1,'2026-11-01 09:00','W1','P1',100),
            (3,1,1,'2026-11-01 10:00','W1','P1',100), 
            (4,1,1,'2026-11-01 11:00','W1','P1',100),
            (5,2,1,'2026-11-01 08:00','W2','P2',50);
        INSERT INTO ScrapRaport VALUES (1,1,1,1,'2026-11-01 08:30',6), (2,1,2,1,'2026-11-01 08:40',4);
    """)
    repo = ScrapRepository()
    repo.get_connection = lambda: SqliteConnection(db)
    return repo


def result(repo, **kwargs):
    return {r.groupBy: (r.cnt, r.prodCnt) for r in repo.get_report_data(**kwargs)}

def test_cycle_with_two_negative_reports_counts_as_one_production_run(scrap_repository):
    assert result(scrap_repository, mode="Machine")["M01"] == (10, 400)

def test_cycles_without_scrap_included_in_production(scrap_repository):
    assert result(scrap_repository, mode="Machine")["M02"] == (0, 50)

def test_reason_mode_gives_the_same_total_production_in_every_row(scrap_repository):
    assert result(scrap_repository, mode="Reason") == {"Pęknięcie": (6, 450), "Wymiar": (4, 450)}

def test_searching_by_cause_works_the_same_as_with_the_list(scrap_repository):
    assert "M01" in result(scrap_repository, mode="Machine", search="Wymiar")
    assert result(scrap_repository, mode="Machine", search="nie-ma-takiej-przyczyny") == {}