import os
import pyodbc
import config



driver = os.getenv("DB_DRIVER", "ODBC Driver 18 for SQL Server")
server = os.environ["DB_SERVER"]
name = os.environ["DB_NAME"]
user = os.getenv("DB_USER")

connection_string = f"Driver={{{driver}}};Server={server};Database={name};"

if user:
    password = os.environ["DB_PASSWORD"].replace("}", "}}")
    connection_string += f"UID={user};PWD={{{password}}};TrustServerCertificate=yes;"
else:
    connection_string += "Trusted_Connection=yes;"




def get_connection() -> pyodbc.Connection:
    connection = pyodbc.connect(connection_string, timeout=10)
    connection.timeout = 30
    return connection