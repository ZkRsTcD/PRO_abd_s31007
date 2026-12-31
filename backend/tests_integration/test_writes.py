import pytest


def recipe_payload(client, headers, **changes):
    details = client.get("/recipe/details/1", headers=headers).json()
    for key in ("id", "Source", "timestart", "User_id", "isActive"):
        details.pop(key)
    details["diameterEmpt"] = float(details["diameterEmpt"])
    return details | changes


def new_user(**changes):
    return {"fname": "Łukasz", "sname": "Żak", "login": "lzak", "password": "Haslo10"} | changes




def test_edit_recipe(client, admin, query):
    response = client.put("/recipe/details/1", json=recipe_payload(client, admin, airTemp=77), headers=admin)
    assert response.status_code == 200, response.text
    assert query("SELECT airTemp, User_id, Source FROM Recipe WHERE id = 1") == [(77, 1, 2)]
    assert query("SELECT airTemp FROM Recipe WHERE id = 2") == [(1,)]


def test_disabling_recipe(client, admin, query):
    assert client.put("/recipe/1", headers=admin).status_code == 200
    assert query("SELECT isActive FROM Recipe WHERE id = 1") == [(False,)]


def test_error_when_INSERT_recipe_row_not_created(client, admin, query):
    payload = recipe_payload(client, admin, Machine_id=9999)
    assert client.post("/recipes", json=payload, headers=admin).status_code == 500
    assert query("SELECT COUNT(*) FROM Recipe") == [(2,)]



def test_new_account_working_and_password_is_hash(client, admin, login_as, query):
    response = client.post("/settings/create-new-user", json=new_user(), headers=admin)
    assert response.status_code == 200, response.text
    fname, sname, stored, role = query("SELECT fname, sname, password_hash, role_id FROM [User] WHERE login = 'lzak'")[0]
    assert (fname, sname, role) == ("Łukasz", "Żak", 1) and stored.startswith("$2")
    login_as("lzak")


def test_taken_login(client, admin, query):
    assert client.post("/settings/create-new-user", json=new_user(login="produktinz"), headers=admin).status_code == 409
    assert query("SELECT COUNT(*) FROM [User]") == [(4,)]


def test_assigning_and_removing_a_role(client, admin, query):
    change = lambda add, remove: client.put("/settings/role/updateusers", headers=admin,
                                            json={"roleId": 3, "toAdd": add, "toRemove": remove})
    assert change([4], []).status_code == 200
    assert query("SELECT role_id FROM [User] WHERE id = 4") == [(3,)]
    assert change([], [4]).status_code == 200
    assert query("SELECT role_id FROM [User] WHERE id = 4") == [(1,)]


def test_new_role_with_permissions(client, admin, query):
    assert client.post("/settings/new-role", headers=admin).status_code == 200
    assert client.put("/settings/edit-role-dsc", json={"id": 5, "newName": "Brygadzista"},
                      headers=admin).status_code == 200
    assert client.post("/settings/role/createmenupermissions", json={"roleId": 5, "toAdd": [1, 6]},
                       headers=admin).status_code == 200
    assert query("SELECT name FROM Role WHERE id = 5") == [("Brygadzista",)]
    assert query("SELECT Menu_id FROM Menu_Role WHERE Role_id = 5 ORDER BY Menu_id") == [(1,), (6,)]


def test_granting_permissions_atomic(client, admin, query):
    response = client.post("/settings/role/createmenupermissions", json={"roleId": 4, "toAdd": [2, 1]},
                           headers=admin)
    assert response.status_code == 500
    assert query("SELECT Menu_id FROM Menu_Role WHERE Role_id = 4") == [(1,)]


def test_removing_not_existing_permission_gives_404(client, admin):
    response = client.request("DELETE", "/settings/role/deletemenupermissions",
                              json={"roleId": 4, "toRemove": [8]}, headers=admin)
    assert response.status_code == 404


def test_no_password_loging_gives_401(client, execute):
    execute("UPDATE [User] SET password_hash = NULL WHERE id = 3")
    assert client.post("/auth/login", json={"login": "operator", "password": "x"}).status_code == 401
