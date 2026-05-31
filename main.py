from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from wallet import get_all_transactions
from wallet import get_all_balance
from pydantic import BaseModel
from wallet import add_transaction, delete_transaction


app = FastAPI()
app.mount("/static",StaticFiles(directory = "static"), name="static")


@app.get("/")
def root():
    return FileResponse("templates/index.html")

@app.get("/api/transactions")
def get_transactions(type: str = None):
    data = get_all_transactions(type)
    return data

@app.get("/api/total-balance")
def get_balance():
    data = get_all_balance()
    return data


class TransactionRequest(BaseModel):
    type: str
    amount: float
    category: str
    note: str = ""

@app.post("/api/add-transaction")
def create_transaction(data: TransactionRequest):
    add_transaction(
        t_type = data.type,
        amount = data.amount,
        category = data.category,
        note = data.note)
    return {"message": "done!", "status": "success"}


@app.delete("/api/transactions/{t_id}")
def remove_transaction(t_id: int):
    delete_transaction(t_id)
    return {"message": "done!", "status": "success"}

