import functools, inspect, logging, os, sys, time
from pathlib import Path
from loguru import logger

CONSOLE_FORMAT = (
    "<green>{time:YYYY-MM-DD HH:mm:ss.SSS}</green> | <level>{level: <8}</level> | "
    "<cyan>{extra[request_id]}</cyan> | <cyan>{name}</cyan>:<cyan>{function}</cyan>:<cyan>{line}</cyan> - <level>{message}</level>"
)
FILE_FORMAT = ("{time:YYYY-MM-DD HH:mm:ss.SSS} | {level: <8} | {extra[request_id]} | "
    "{name}:{function}:{line} - {message}")

class InterceptHandler(logging.Handler):
    def emit(self, record: logging.LogRecord) -> None:
        try:
            level = logger.level(record.levelname).name
        except ValueError:
            level = record.levelno
        frame, depth = inspect.currentframe(), 0
        while frame and (depth == 0 or frame.f_code.co_filename == logging.__file__):
            frame = frame.f_back
            depth += 1
        logger.opt(depth=depth, exception=record.exc_info).log(level, record.getMessage())

def setup_logging() -> None:
    level = os.getenv("LOG_LEVEL", "INFO").upper()
    log_dir = os.getenv("LOG_DIR", "logs")
    as_json = os.getenv("LOG_JSON", "false").lower() == "true"

    logger.remove()
    logger.configure(extra={"request_id": "-"})

    logger.add(sys.stderr, level=level, format=CONSOLE_FORMAT, serialize=as_json,
        backtrace=True, diagnose=False)

    if log_dir:
        path = Path(log_dir); path.mkdir(parents=True, exist_ok=True)
        logger.add(path / "app.log", level=level, format=FILE_FORMAT, serialize=as_json,
                   rotation="10 MB", retention="14 days", compression="zip",
                   enqueue=True, encoding="utf-8", backtrace=True, diagnose=False)
        logger.add(path / "errors.log", level="ERROR", format=FILE_FORMAT, serialize=as_json,
                   rotation="10 MB", retention="30 days", compression="zip",
                   enqueue=True, encoding="utf-8", backtrace=True, diagnose=False)

    logging.basicConfig(handlers=[InterceptHandler()], level=0, force=True)
    for name in ("uvicorn", "uvicorn.error", "fastapi"):
        std = logging.getLogger(name); std.handlers = []; std.propagate = True

    access = logging.getLogger("uvicorn.access"); access.handlers = []; access.propagate = False

    logger.info("Logowanie skonfigurowane (poziom={}, katalog={!r}, json={})", level, log_dir, as_json)

def log_duration(threshold_ms: float = 2000):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            start = time.perf_counter()
            try:
                return func(*args, **kwargs)
            finally:
                ms = (time.perf_counter() - start) * 1000
                logger.log("WARNING" if ms > threshold_ms else "DEBUG", "SQL {}: {:.0f} ms", func.__qualname__, ms)
        return wrapper
    return decorator