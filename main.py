from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from wallet import get_all_transactions



app = FastAPI()
app.mount("/static",StaticFiles(directory = "static"), name="static")


@app.get("/")
def root():
    return FileResponse("templates/index.html")

@app.get("/api/transactions")
def get_transactions():
    data =  get_all_transactions()
    return data
