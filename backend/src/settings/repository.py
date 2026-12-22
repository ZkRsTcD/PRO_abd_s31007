import pyodbc
from typing import List
from logging_config import log_duration

from database import connection_string

from settings.models import UserListItem, RoleListItem, MenuListItem


class SettingsRepository:

      def get_connection(self):
            return pyodbc.connect(connection_string)


      @log_duration(threshold_ms=2000)
      def get_all_users(self) -> list[UserListItem]:
          connection = self.get_connection()
          cursor = connection.cursor()
          try:
                cursor.execute("""
                  SELECT u.id, u.fname, u.sname, u.login, u.role_id,
                        CAST(CASE
                              WHEN EXISTS(
                              SELECT 1 FROM Menu_Role mr
                              JOIN Menu m ON m.id = mr.Menu_id
                              WHERE mr.Role_id = u.role_id AND m.title = 'SETTINGS'
                        ) THEN 1
                        Else 0
                        END AS BIT) AS hasSettingsAccess
                  FROM [User] u
                  ORDER BY u.id
                """)
                rows = cursor.fetchall()
                columns = [column[0] for column in cursor.description]
                users_list = [UserListItem(**dict(zip(columns, row))) for row in rows]
                return users_list
          finally:
                cursor.close()
                connection.close()

      @log_duration(threshold_ms=2000)
      def get_all_roles(self) -> list[RoleListItem]:
            connection = self.get_connection()
            cursor = connection.cursor()
            try:
                  cursor.execute("SELECT r.id, r.name, (SELECT COUNT(*) FROM [User] u WHERE r.id = u.role_id) AS number_of_users FROM [Role] r ORDER BY r.id")
                  rows = cursor.fetchall()
                  columns = [column[0] for column in cursor.description]
                  roles_list = [RoleListItem(**dict(zip(columns, row))) for row in rows]
                  return roles_list
            finally:
                  cursor.close()
                  connection.close()

      @log_duration(threshold_ms=2000)
      def get_whole_menu(self) -> list[MenuListItem]:
                connection = self.get_connection()
                cursor = connection.cursor()
                try:
                      cursor.execute("SELECT id, title FROM Menu")
                      rows = cursor.fetchall()
                      columns = [column[0] for column in cursor.description]
                      menu_list = [MenuListItem(**dict(zip(columns, row))) for row in rows]
                      return menu_list
                finally:
                      cursor.close()
                      connection.close()
    
      def get_permitted_menu(self, role_id: int) -> list[dict] | None:
            connection = self.get_connection()
            cursor = connection.cursor()
            try:
                  cursor.execute("SELECT id, title FROM Menu m JOIN Menu_Role mr ON m.id = mr.Menu_id WHERE mr.Role_id = ?", role_id)
                  rows = cursor.fetchall()
                  if rows is None:
                         return None
                  columns = [column[0] for column in cursor.description]
                  menu_list = [dict(zip(columns, row)) for row in rows]
                  return menu_list
            finally:
                  cursor.close()
                  connection.close()

      def get_assigned_users(self, role_id: int) -> list[dict] | None:
            connection = self.get_connection()
            cursor = connection.cursor()
            try:
                  cursor.execute("SELECT id FROM [User] WHERE role_id = ?", role_id)
                  rows = cursor.fetchall()
                  if rows is None:
                         return None
                  columns = [column[0] for column in cursor.description]
                  users_list = [dict(zip(columns, row)) for row in rows]
                  return users_list
            finally:
                  cursor.close()
                  connection.close()


      def update_users_permissions(self, role_id: int, to_add: List[int], to_remove: List[int]) -> bool:
            connection = self.get_connection()
            cursor = connection.cursor()
            try:
                  if to_remove:
                        #No removal. Setting role to id = 1 (No access)
                        query = "UPDATE [User] SET role_id = 1 WHERE id = ?"
                        parameters = [(u,) for u in to_remove]
                        cursor.executemany(query, parameters)
                  if to_add:
                        query = "UPDATE [User] SET role_id = ? WHERE id = ?"
                        parameters = [(role_id, u) for u in to_add]
                        cursor.executemany(query, parameters)
                  connection.commit()
                  return True
            except Exception:
                  connection.rollback()
                  raise
            finally:
                  cursor.close()
                  connection.close()

      def create_menu_permissions(self, role_id: int, menu_id: List[int]) -> bool:
            connection = self.get_connection()
            cursor = connection.cursor()
            try:
                  query = "INSERT INTO Menu_Role (Menu_id, Role_id) VALUES (?, ?)"
                  parameters = [(m, role_id) for m in menu_id]
                  cursor.executemany(query, parameters)
                  connection.commit()
                  return True
            except Exception:
                  connection.rollback()
                  raise
            finally:
                  cursor.close()
                  connection.close()

      def delete_menu_permissions(self, role_id: int, menu_id: List[int]) -> bool:
            connection = self.get_connection()
            cursor = connection.cursor()
            try:
                  placeholders = ','.join(['?'] * len(menu_id))
                  query = f"SELECT Role_id, Menu_id FROM Menu_Role WHERE Role_id = ? AND Menu_id IN ({placeholders})"
                  parameters = [role_id] + menu_id
                  cursor.execute(query, parameters)
                  rows = cursor.fetchall()
                  if not rows:
                        return False
                  delete_query = f"DELETE FROM Menu_Role WHERE Role_id = ? AND Menu_id IN ({placeholders})"
                  cursor.execute(delete_query, parameters)
                  connection.commit()
                  return True
            except Exception:
                  connection.rollback()
                  raise
            finally:
                  cursor.close()
                  connection.close()

      def create_user(self, fname: str, sname: str, login: str, password_hash: str) -> dict:
            connection = self.get_connection()
            cursor = connection.cursor()
            try:
                  cursor.execute("SELECT MAX(id) + 1 FROM [User]")
                  row = cursor.fetchone()
                  new_id = row[0] if row is not None else 1                              #TEMPORARY
                  cursor.execute("""
                  INSERT INTO [User] (id, fname, sname, login, password_hash, role_id)
                  OUTPUT INSERTED.id, INSERTED.fname, INSERTED.sname, INSERTED.login, INSERTED.password_hash, INSERTED.role_id
                  VALUES (?, ?, ?, ?, ?, 1)
                  """, [new_id, fname, sname, login, password_hash])
                  inserted_row = cursor.fetchone()
                  if inserted_row is None or cursor.description is None:
                        raise RuntimeError("Nie udało się pobrać utworzonego użytkownika")
                  columns = [column[0] for column in cursor.description]
                  connection.commit()
                  return dict(zip(columns, inserted_row))
            except Exception:
                  connection.rollback()
                  raise
            finally:
                  cursor.close()
                  connection.close()

      def login_exists(self, login: str) -> bool:
            connection = self.get_connection()
            cursor = connection.cursor()
            try:
                  cursor.execute("SELECT 1 FROM [User] WHERE login = ?", login)
                  row = cursor.fetchone()
                  if row is None:
                        return False
                  else:
                        return True
            finally:
                  cursor.close()
                  connection.close()

      def update_users_data(self, 
            user_id: int, 
            login: str, 
            fname: str, 
            sname: str) -> bool:
            connection = self.get_connection()
            cursor = connection.cursor()
            try:
                  cursor.execute("UPDATE [User] SET fname = ?, sname = ?, login = ? WHERE id = ?", [fname, sname, login, user_id])
                  connection.commit()
                  return True
            except Exception:
                  connection.rollback()
                  raise
            finally:
                  cursor.close()
                  connection.close()

      def update_role_dsc(self, role_id: int, new_dsc: str) -> bool:
            connection = self.get_connection()
            cursor = connection.cursor()
            try:
                  cursor.execute("UPDATE Role SET name = ? WHERE id = ?", [new_dsc, role_id])
                  connection.commit()
                  return True
            except Exception:
                  connection.rollback()
                  raise
            finally:
                  cursor.close()
                  connection.close()

      def insert_new_role(self) -> bool:
            connection = self.get_connection()
            cursor = connection.cursor()
            try:
                  cursor.execute("SELECT MAX(id) + 1 FROM Role")
                  row = cursor.fetchone()
                  new_id = row[0] if row is not None else 1                              #TEMPORARY
                  cursor.execute("INSERT INTO Role VALUES (?, '_NameToBeChanged_')", new_id)
                  connection.commit()
                  return True
            except Exception:
                  connection.rollback()
                  raise
            finally:
                  cursor.close()
                  connection.close()
