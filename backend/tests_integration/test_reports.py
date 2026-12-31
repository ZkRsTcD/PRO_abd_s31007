import pytest

SOURCE_TABLES = ["MachineWorkCycle", "AlarmRaport", "QualityInspection", "SetupInspection",
                 "ScrapRaport", "Visualization", "Machine", "Stops", "Scrap", "Alarms"]

def get(client, headers, url, **params):
    response = client.get(url, params=params, headers=headers)
    assert response.status_code == 200, response.text
    return response.json()

def ids(rows):
    return [row["id"] for row in rows]

@pytest.mark.parametrize("mode,expected", [
    ("Reason",   {"Brak surowca": (2, 900), "Awaria": (1, 120)}),
    ("Machine",  {"M01": (2, 420), "M02": (1, 600)}),
    ("Operator", {"Ewa Inżynier": (1, 300), "Piotr ProduktInż": (2, 720)}),
])
def test_stoppage_report(client, admin, mode, expected):
    rows = get(client, admin, "/stoppage/report-data", mode=mode)
    assert {r["groupBy"]: (r["cnt"], r["totalWait"]) for r in rows} == expected

@pytest.mark.parametrize("mode,expected", [
    ("Reason",   {"Pęknięcie": (11, 400), "Wymiar": (4, 400)}),
    ("Machine",  {"M01": (10, 300), "M02": (5, 100)}),
    ("Operator", {"Ewa Inżynier": (10, 200), "Piotr ProduktInż": (5, 200)}),
])
def test_scrap_report(client, admin, mode, expected):
    rows = get(client, admin, "/scrap/report-data", mode=mode)
    assert {r["groupBy"]: (r["cnt"], r["prodCnt"]) for r in rows} == expected

@pytest.mark.parametrize("url,expected", [
    ("/production", [3, 2, 1]),
    ("/stoppage", [3, 2]),
    ("/scrap", [2, 1]),
    ("/alarms", [1]),
    ("/quality", [1]),
])
def test_todate_covers_entire_day(client, admin, url, expected):
    rows = get(client, admin, url, from_date="2026-11-01", to_date="2026-11-01")
    assert ids(rows) == expected

@pytest.mark.parametrize("url,params,expected", [
    ("/production", {"worksNo": "W2"}, [5, 4]),
    ("/production", {"partNo": "P1"}, [3, 2, 1]),
    ("/production", {"search": "Inżynier"}, [2, 1]),
    ("/stoppage", {"machine": "M02"}, [4]),
    ("/stoppage", {"search": "surowca"}, [4, 2]),
    ("/scrap", {"search": "Wymiar"}, [2]),
    ("/alarms", {"machine": "M02"}, [2]),
    ("/alarms", {"operator": "Ewa Inżynier"}, [1]),
    ("/quality", {"partNo": "P2"}, [2]),
    ("/recipes", {"machine": "M02"}, [2]),
    ("/recipes", {"search": "R-100"}, [1]),
])
def test_filter_search(client, admin, url, params, expected):
    assert ids(get(client, admin, url, **params)) == expected


def test_pagination(client, admin):
    assert ids(get(client, admin, "/production", offset=1, limit=2)) == [4, 3]


@pytest.mark.parametrize("url,expected", [
    ("/production/filter-data", {"worksNos": ["W1", "W2"], "partNos": ["P1", "P2"]}),
    ("/stoppage/filter-data", {"machines": ["M01", "M02"]}),
    ("/scrap/filter-data", {"worksNos": ["W1", "W2"]}),
    ("/quality/filter-data", {"machines": ["M01", "M02"]}),
    ("/alarms/filter-data", {"machines": ["M01", "M02"]}),
    ("/recipes/filter-data", {"machines": ["M01", "M02"]}),
])
def test_filter_lists(client, admin, url, expected):
    data = get(client, admin, url)
    assert {key: data[key] for key in expected} == expected


def test_inspection_and_supervisor(client, admin):
    rows = {r["id"]: r for r in get(client, admin, "/quality")}
    assert rows[1]["isOk"] is True and rows[1]["supervisor_sname"] == "Admin"
    assert rows[2]["isOk"] is False and rows[2]["supervisor_sname"] is None
    assert get(client, admin, "/quality/details/2")["c_diamet"] is False
    assert client.get("/quality/details/999", headers=admin).status_code == 404


def test_livestatus_data_update(client, admin, execute):
    assert [m["iWork"] for m in get(client, admin, "/live-status/get-all")] == [True, False]
    execute("UPDATE Visualization SET iWork = 1, UpdatedAt = GETDATE() WHERE id = 2")
    assert [m["iWork"] for m in get(client, admin, "/live-status/get-all")] == [True, True]


def test_no_SQL_injection(client, admin, query):
    assert get(client, admin, "/production", search="x'; DROP TABLE Recipe;--") == []
    assert query("SELECT COUNT(*) FROM Recipe") == [(2,)]


def test_no_machine_data_modification(client, admin, query):
    """WF 2d."""
    def snapshot():
        return {t: sorted(map(repr, query(f"SELECT * FROM {t}"))) for t in SOURCE_TABLES}

    before = snapshot()
    for url in ["/live-status/get-all", "/production", "/production/filter-data", "/stoppage",
                "/stoppage/filter-data", "/stoppage/report-data", "/scrap", "/scrap/filter-data",
                "/scrap/report-data", "/quality", "/quality/filter-data", "/quality/details/1",
                "/alarms", "/alarms/filter-data", "/recipes", "/recipes/filter-data"]:
        get(client, admin, url)
    assert snapshot() == before


@pytest.mark.xfail(strict=True, reason="Raport postojów grupuje po imieniu i nazwisku nie po id operatora")
def test_same_sname_counted_separately(client, admin, execute):
    execute("UPDATE [User] SET fname = N'Inny', sname = N'Operator' WHERE id = 2")
    assert len(get(client, admin, "/stoppage/report-data", mode="Operator")) == 2
