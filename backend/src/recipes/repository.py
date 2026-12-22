import pyodbc
import datetime
from typing import Optional
from logging_config import log_duration

#from src.main import connection_string
from database import connection_string
#from pyodbc import .......

from recipes.models import RecipeListItem



class RecipeRepository:
    
    def get_connection(self):
        return pyodbc.connect(connection_string)

    @log_duration(threshold_ms=2000)
    def get_recipes(self, 
        from_date: str | None = None,
        to_date: str | None = None,
        search: str | None = None,
        machine: str | None = None,
        offset: int = 0,
        limit: int = 50
    ) -> list[RecipeListItem]:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            query = """
                SELECT r.id, m.machine_code, r.timestart, r.User_id, r.name, u.fname, u.sname, r.isActive FROM Recipe r 
                JOIN [User] u ON User_id = u.id
                JOIN Machine m ON r.Machine_id = m.id
                WHERE 1=1
            """
            parameters = []

            if from_date:
                query += " AND r.timestart >= ?"
                parameters.append(from_date)

            if to_date:
                query += " AND r.timestart < DATEADD(day, 1, CAST(? AS DATE))"
                parameters.append(to_date)

            if machine:
                query += " AND m.machine_code = ?"
                parameters.append(machine)

            if search:
                query += " AND (r.id LIKE ? OR m.machine_code LIKE ? OR r.name LIKE ? OR u.fname LIKE ? OR u.sname LIKE ?)"
                search_pattern = f"%{search}%"
                parameters.extend([search_pattern, search_pattern, search_pattern, search_pattern, search_pattern])

            query += " ORDER BY r.timestart DESC"

            query += " OFFSET ? ROWS"
            parameters.append(offset)
            
            query += " FETCH NEXT ? ROWS ONLY"
            parameters.append(limit)
            

            cursor.execute(query, parameters)
            rows = cursor.fetchall()
            columns = [column[0] for column in cursor.description]
            recipes_list = [RecipeListItem(**dict(zip(columns, row))) for row in rows]
            return recipes_list
        finally:
            cursor.close()
            connection.close()

    def get_by_id(self, recipe_id: int) -> Optional[dict]:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute("SELECT * FROM Recipe WHERE id = ?", recipe_id)
            row = cursor.fetchone()
            if row is None:
                return None
            columns = [column[0] for column in cursor.description]
            recipe = dict(zip(columns, tuple(row)))
            return recipe
        finally:
            cursor.close()
            connection.close()
    
    def update(self, recipe_id: int, fields: dict) -> bool:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            set_content = ", ".join([f"{key} = ?" for key in fields.keys()])
            sql_query = f"UPDATE Recipe SET {set_content} WHERE id = ?"
            query_values = list(fields.values()) + [recipe_id]
            cursor.execute(sql_query, query_values)
            connection.commit()
            return True
        except Exception:
            connection.rollback()
            raise
        finally:
            cursor.close()
            connection.close()

    # def delete(self, recipe_id: int) -> bool:
    #     connection = self.get_connection()
    #     cursor = connection.cursor()
    #     try:
    #         cursor.execute("SELECT id FROM Recipe WHERE id = ?", recipe_id)
    #         if cursor.fetchone() is None:
    #             return False
    #         cursor.execute("DELETE FROM Recipe WHERE id = ?", recipe_id)
    #         connection.commit()
    #         return True
    #     except Exception:
    #         connection.rollback()
    #         raise
    #     finally:
    #         cursor.close()
    #         connection.close()

    def disable(self, recipe_id: int) -> bool:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute("SELECT id FROM Recipe WHERE id = ?", recipe_id)
            if cursor.fetchone() is None:
                return False
            cursor.execute("UPDATE Recipe SET isActive = 0 WHERE id = ?", recipe_id)
            connection.commit()
            return True
        except Exception:
            connection.rollback()
            raise
        finally:
            cursor.close()
            connection.close()

    def create(self, fields_to_insert: dict) -> int:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute("SELECT MAX(id) + 1 FROM Recipe")
            row = cursor.fetchone()
            new_id = row[0] if row is not None else 1
            fields_to_insert['id'] = new_id                             #PO STRONIE BAZY?
            columns = ", ".join(fields_to_insert.keys())
            placeholders = ", ".join(["?" for _ in fields_to_insert])
            sql_query = f"INSERT INTO Recipe ({columns}) VALUES ({placeholders})"
            cursor.execute(sql_query, list(fields_to_insert.values()))
            connection.commit()
            return new_id
        except Exception:
            connection.rollback()
            raise
        finally:
            cursor.close()
            connection.close()

    def get_filters_machine(self) -> list[str]:
            connection = self.get_connection()
            cursor = connection.cursor()
            try:
                cursor.execute("""
                    SELECT DISTINCT m.machine_code FROM Recipe r
                    RIGHT JOIN Machine m ON r.Machine_id = m.id
                    ORDER BY m.machine_code ASC
                """)
                rows = cursor.fetchall()
                return [row[0] for row in rows]
            finally:
                cursor.close()
                connection.close()
