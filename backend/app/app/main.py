from pathlib import Path
import sys

# Compatibility shim for running from backend/app with: uvicorn app.main:app
project_app_dir = Path(__file__).resolve().parents[1]
if str(project_app_dir) not in sys.path:
    sys.path.insert(0, str(project_app_dir))

from main import app  # noqa: E402
