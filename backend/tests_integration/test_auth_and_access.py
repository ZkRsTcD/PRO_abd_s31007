import pytest

MODULES = {
    "/live-status": "/live-status/get-all",
    "/production": "/production",
    "/recipes": "/recipes",
    "/settings": "/settings/users",
    "/alarms": "/alarms",
    "/quality": "/quality",
    "/stoppage": "/stoppage",
    "/scrap": "/scrap",
}
ROLE_PAGES = {
    "admin": set(MODULES),
    "inzynier": set(MODULES) - {"/settings"},
    "produktinz": {"/live-status"},
    "bezdostepu": set(),
}


@pytest.mark.parametrize("login", ROLE_PAGES)
@pytest.mark.parametrize("page", MODULES)
def test_module_access_determined_by_database_role(client, login_as, login, page):
    response = client.get(MODULES[page], headers=login_as(login))
    assert response.status_code == (200 if page in ROLE_PAGES[login] else 403), response.text


def test_wrong_password_and_login_gives_401(client):
    for login, password in [("admin", "zle-haslo"), ("nie", "ToChybaNieHasloNie")]:
        assert client.post("/auth/login", json={"login": login, "password": password}).status_code == 401


def test_menu_contains_only_role_modules(client, login_as):
    menu = client.get("/auth/menu", headers=login_as("produktinz")).json()
    assert [m["page_address"] for m in menu] == ["/live-status", "/personal-settings"]


def test_administrator_doesnt_get_personal_settings_item(client, admin):
    pages = {m["page_address"] for m in client.get("/auth/menu", headers=admin).json()}
    assert pages == ROLE_PAGES["admin"]


def test_revoking_permission_takes_effect_without_relogging(client, login_as, admin):
    produktinz = login_as("produktinz")
    assert client.get("/live-status/get-all", headers=produktinz).status_code == 200
    response = client.request("DELETE", "/settings/role/deletemenupermissions",
                              json={"roleId": 4, "toRemove": [1]}, headers=admin)
    assert response.status_code == 200, response.text
    assert client.get("/live-status/get-all", headers=produktinz).status_code == 403


def test_changing_own_password_saved(client, login_as):
    response = client.put("/auth/change-password", headers=login_as("produktinz"),
                          json={"currentPassword": "Haslo10", "newPassword": "nowehaslo1"})
    assert response.status_code == 200, response.text
    assert client.post("/auth/login", json={"login": "produktinz", "password": "Haslo10"}).status_code == 401
    login_as("produktinz", "nowehaslo1")
