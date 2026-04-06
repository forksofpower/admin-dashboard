from fastapi import FastAPI
from fastapi.responses import FileResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI()

app.mount("/admin/public", StaticFiles(directory="public"), name="public")

@app.get("/")
async def redirectToAdmin():
    return RedirectResponse(url="/admin", status_code=302)

@app.get("/{full_path:path}")
async def index(full_path: str):
    return FileResponse('public/index.html')

