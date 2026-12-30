import config
from fastapi import FastAPI, Body, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import pyodbc
import uuid
import time
import os
from pathlib import Path
import uvicorn
from loguru import logger
from logging_config import setup_logging

src_dir = Path(__file__).resolve().parent

setup_logging()


from production.router import router as production_router
from recipes.router import router as recipes_router
from settings.router import router as settings_router
from alarms.router import router as alarms_router
from liveStatus.router import router as live_status_router
from auth.router import router as auth_router
from quality.router import router as quality_router
from stoppage.router import router as stoppage_router
from scrap.router import router as scrap_router

QUIET_PATHS = {"/live-status/get-all"}

app = FastAPI()

@app.middleware("http")
async def log_requests(request: Request, call_next):
    request_id = uuid.uuid4().hex[:8]
    start = time.perf_counter()
    with logger.contextualize(request_id=request_id):
        try:
            response = await call_next(request)
        except Exception:
            logger.exception("Nieobsłużony wyjątek: {} {}", request.method, request.url.path)
            response = JSONResponse(status_code=500, content={"detail": "Wewnętrzny błąd serwera"})
        ms = (time.perf_counter() - start) * 1000
        status = response.status_code
        if status >= 500:
            level = "ERROR"
        elif status >= 400:
            level = "WARNING"
        elif request.url.path in QUIET_PATHS:
            level = "DEBUG"
        else:
            level = "INFO"
        logger.log(level, "{} {} -> {} ({:.0f} ms) user_id={}", request.method, request.url.path,
                   status, ms, getattr(request.state, "user_id", "-"))
    response.headers["X-Request-ID"] = request_id
    return response

# connection_string = (
#     "Driver={ODBC Driver 18 for SQL Server};"
#     "Server=(localdb)\\MSSQLLocalDB;"
#     "Database=TestPRO;"
#     "Trusted_Connection=yes;"
# )


# db_server = os.getenv("DB_SERVER", "db")
# db_name = os.getenv("DB_NAME", "TestPRO")
# db_user = os.getenv("DB_USER", "sa")
# db_password = os.getenv("DB_PASSWORD", "TwojeSuperSilneHaslo123!")

# connection_string = (
#     f"Driver={{ODBC Driver 18 for SQL Server}};"
#     f"Server={db_server};"
#     f"Database={db_name};"
#     f"UID={db_user};"
#     f"PWD={db_password};"
# )


#  /\ Wersja sterownika ODBC zmianiona z 17 na 18. Może powodować problemy


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


app.include_router(production_router, tags=["Produkcja"])
app.include_router(recipes_router, tags=["Receptury"])
app.include_router(settings_router, tags=["Ustawienia"])
app.include_router(alarms_router, tags=["Alarmy"])
app.include_router(live_status_router, tags=["LiveStatus"])
app.include_router(auth_router, tags=['Auth'])
app.include_router(quality_router, tags=['Quality'])
app.include_router(stoppage_router, tags=['Stoppage'])
app.include_router(scrap_router, tags=['Scrap'])



if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8080, log_config=None, timeout_graceful_shutdown=10)
    logger.remove()
    os._exit(0)




