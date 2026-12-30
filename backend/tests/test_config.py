import os, subprocess, sys
from pathlib import Path

SRC = str(Path(__file__).resolve().parent.parent / "src")

def import_security(**env_overrides):
    env = {k: v for k, v in os.environ.items() if k != "JWT_SECRET_KEY"}
    env.update(env_overrides, PYTHONPATH=SRC)
    return subprocess.run([sys.executable, "-c", "import auth.security"], env=env, capture_output=True, text=True, cwd=SRC)

def test_app_start_fail_without_jwt_key():
    result = import_security()
    assert result.returncode != 0 and "JWT_SECRET_KEY" in result.stderr

def test_import_with_jwt_key_import_passes():
    assert import_security(JWT_SECRET_KEY="TEST").returncode == 0