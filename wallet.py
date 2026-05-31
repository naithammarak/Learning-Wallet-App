

import sqlite3
import sys
from datetime import datetime

if sys.platform == "win32":
    sys.stdout.reconfigure(encoding='utf-8')
# creat table when no file

def check_db():
    conn = sqlite3.connect("wallet.db")
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS transactions(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            type TEXT NOT NULL,
            amount REAL NOT NULL,
            category TEXT NOT NULL,
            date TEXT NOT NULL,
            note TEXT
            )''')
    conn.commit()
    conn.close()
    
        
        
    
        
    return {"status":"success","message":"Database checked successfully"}


    


# add transaction


def add_transaction(t_type,amount,category,note=""):
    current_time = datetime.now().strftime("%Y-%m-%d %H:%M")
    conn = sqlite3.connect('wallet.db')
    cursor = conn.cursor()
    cursor.execute('''
        INSERT INTO transactions(type,amount,category,date,note) VALUES(?,?,?,?,?)
    ''',(t_type,amount,category,current_time,note))
    conn.commit()
    conn.close()

    


# def view_transaction():
#     conn = sqlite3.connect('wallet.db')
#     cursor = conn.cursor()
#     cursor.execute('''SELECT * FROM transactions''')
#     rows = cursor.fetchall()

#     for row in rows:
#         print(row)
    
#     conn.close()

def get_balance():
    conn = sqlite3.connect('wallet.db')
    cursor = conn.cursor()
    cursor.execute('''SELECT type,amount FROM transactions''')
    rows = cursor.fetchall()
    total_income = 0.0
    total_expense = 0.0

    for row in rows:
        if row[0] == "income":
            total_income += row[1]
        elif row[0] == "expense":
            total_expense += row[1]

    conn.close()
    
    total_balance = total_income - total_expense
    

    return total_balance





    
 
        
def get_all_transactions(t_type=None):
    conn = sqlite3.connect('wallet.db')
    cursor = conn.cursor()
    if t_type and t_type != 'all':
        cursor.execute('''SELECT * FROM transactions WHERE type = ?''', (t_type,))
    else:
        cursor.execute('''SELECT * FROM transactions''')
    rows = cursor.fetchall()
    conn.close()
    return rows


def get_all_balance():
    conn = sqlite3.connect('wallet.db')
    cursor = conn.cursor()
    cursor.execute('''SELECT 
    (SELECT COALESCE(SUM(amount), 0) FROM transactions WHERE type = 'income'),
    (SELECT COALESCE(SUM(amount), 0) FROM transactions WHERE type = 'expense')

     ''')
    result = cursor.fetchone()
    
    conn.close()
    total_income = result[0]
    total_expense = result[1]
    total_balance = total_income - total_expense
    return {
        "total_income": total_income,
        "total_expense": total_expense,
        "total_balance": total_balance
    }


def delete_transaction(t_id: int):
    conn = sqlite3.connect('wallet.db')
    cursor = conn.cursor()
    cursor.execute('''DELETE FROM transactions WHERE id = ?''', (t_id,))
    conn.commit()
    conn.close()




        
