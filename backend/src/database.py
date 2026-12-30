import os
import pyodbc
import config

connection_string = (
    "Driver={ODBC Driver 18 for SQL Server};"
    "Server=(localdb)\\MSSQLLocalDB;"
    "Database=SCADAInterfaceDatabase;"
    "Trusted_Connection=yes;"
)

def get_connection() -> pyodbc.Connection:
    connection = pyodbc.connect(connection_string, timeout=10)
    connection.timeout = 30
    return connection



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







# driver = os.getenv("DB_DRIVER", "ODBC Driver 18 for SQL Server")
# server = os.environ["DB_SERVER"]
# name = os.environ["DB_NAME"]
# user = os.getenv("DB_USER")

# connection_string = f"Driver={{{driver}}};Server={server};Database={name};"

# if user:
#     password = os.environ["DB_PASSWORD"].replace("}", "}}")
#     connection_string += f"UID={user};PWD={{{password}}};TrustServerCertificate=yes;"
# else:
#     connection_string += "Trusted_Connection=yes;"


# def get_connection() -> pyodbc.Connection:
#     return pyodbc.connect(connection_string)