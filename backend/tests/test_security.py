import base64, json
from datetime import timedelta
from auth import security
import pytest
from fastapi import HTTPException

def _b64(data: dict) -> str:
    return base64.urlsafe_b64encode(json.dumps(data).encode()).rstrip(b"=").decode()

def test_expired_token_rejected():
    token = security.create_access_token({"sub": "7"}, expires_delta=timedelta(seconds=-1))
    assert security.decode_access_token(token) is None

def test_token_with_swapped_payload_rejected():
    header, _, signature = security.create_access_token({"sub": "7"}).split(".")
    assert security.decode_access_token(f"{header}.{_b64({'sub': '1'})}.{signature}") is None

def test_hash_is_verifable():
    h1, h2 = security.hash_password("tajne123"), security.hash_password("tajne123")
    assert h1 != h2 and security.verify_password("tajne123", h1) and not security.verify_password("inne", h1)

def test_new_password_must_differ(auth_service):
    with pytest.raises(HTTPException) as error:
        auth_service.update_password(1, "haslo123", "haslo123")
    assert error.value.status_code == 400

def test_wrong_current_password_is_rejected(auth_service):
    with pytest.raises(HTTPException) as error:
        auth_service.update_password(1, "zle-haslo", "nowe-haslo")
    assert error.value.status_code == 401