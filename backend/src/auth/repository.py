import pyodbc

from typing import Optional
from database import connection_string
from auth.models import MenuResponse
#from security import create_access_token, decode_access_token, verify_password


class AuthRepository:

    def get_connection(self):
        return pyodbc.connect(connection_string)

    def get_user_by_login(self, login: str) -> Optional[dict]:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute("SELECT * FROM [User] WHERE login = ?", login)
            row = cursor.fetchone()
            if row is None:
                return None
            columns = [column[0] for column in cursor.description]
            user = dict(zip(columns, tuple(row)))
            return user
        finally:
            cursor.close()
            connection.close()

    def get_user_by_id(self, user_id: int) -> Optional[dict]:
            connection = self.get_connection()
            cursor = connection.cursor()
            try:
                cursor.execute("SELECT * FROM [User] WHERE id = ?", user_id)
                row = cursor.fetchone()
                if row is None:
                    return None
                columns = [column[0] for column in cursor.description]
                user = dict(zip(columns, tuple(row)))
                return user
            finally:
                cursor.close()
                connection.close()

    def update_password_hash(self, user_id: int, password_hash: str) -> None:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute("UPDATE [User] SET password_hash = ? WHERE id = ?", [password_hash, user_id])
            connection.commit()
        except Exception:
            connection.rollback()
            raise
        finally:
            cursor.close()
            connection.close()

    def get_users_menu(self, user_id: int) -> MenuResponse | None:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            query = """
                SELECT m.id, m.title, m.page_address FROM Menu m
                JOIN Menu_Role mr ON m.id = mr.Menu_id
                JOIN [User] u ON u.role_id = mr.Role_id
                WHERE u.id = ?
            """
            cursor.execute(query, user_id)
            row = cursor.fetchone()
            if row is None:
                return None
            columns = [column[0] for column in cursor.description]
            return MenuResponse(**dict(zip(columns, row)))
        finally:
            cursor.close()
            connection.close()

    #def is_done_by_admin()
