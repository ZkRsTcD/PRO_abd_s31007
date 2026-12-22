import pyodbc
from logging_config import log_duration

from database import connection_string

from production.models import ProductionListItem


class ProductionRepository:

    def get_connection(self):
        return pyodbc.connect(connection_string)

    @log_duration(threshold_ms=2000)
    def get_production(self, 
        from_date: str | None = None,
        to_date: str | None = None,
        search: str | None = None,
        worksNo: str | None = None,
        partNo: str | None = None,
        offset: int = 0,
        limit: int = 50
    ) -> list[ProductionListItem]:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            query = """
                SELECT p.id, m.machine_code, p.timestart, p.worksorder, p.partnum, r.name, p.quantity, u.fname, u.sname, p.timework, p.timewait, s.reason FROM MachineWorkCycle p
                JOIN Recipe r ON p.Recipe_id = r.id
                JOIN [User] u ON p.User_id = u.id
                JOIN Machine m ON p.Machine_id = m.id
                LEFT JOIN Stops s ON p.Stops_id = s.id
                WHERE 1=1
            """
            parameters = []

            if from_date:
                query += " AND p.timestart >= ?"
                parameters.append(from_date)

            if to_date:
                query += " AND p.timestart < DATEADD(day, 1, CAST(? AS DATE))"
                parameters.append(to_date)

            if worksNo:
                query += " AND p.worksorder = ?"
                parameters.append(worksNo)

            if partNo:
                query += " AND p.partnum = ?"
                parameters.append(partNo)

            if search:
                query += " AND (p.worksorder LIKE ? OR p.partnum LIKE ? OR r.name LIKE ? OR u.fname LIKE ? OR u.sname LIKE ? OR p.id LIKE ? OR s.reason LIKE ? OR m.machine_code LIKE ?)"
                search_pattern = f"%{search}%"
                parameters.extend([search_pattern, search_pattern, search_pattern, search_pattern, search_pattern, search_pattern, search_pattern, search_pattern])

            query += " ORDER BY p.timestart DESC"

            query += " OFFSET ? ROWS"
            parameters.append(offset)

            query += " FETCH NEXT ? ROWS ONLY"
            parameters.append(limit)

            #print(query)

            cursor.execute(query, parameters)
            rows = cursor.fetchall()
            columns = [column[0] for column in cursor.description]
            production_list = [ProductionListItem(**dict(zip(columns, row))) for row in rows]
            return production_list
        finally:
            cursor.close()
            connection.close()


    def get_filters_worksorder(self) -> list[str]:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute("""
                SELECT DISTINCT worksorder FROM MachineWorkCycle
                ORDER BY worksorder ASC
            """)
            rows = cursor.fetchall()
            return [row[0] for row in rows]
        finally:
            cursor.close()
            connection.close()

    def get_filters_partnum(self) -> list[str]:
            connection = self.get_connection()
            cursor = connection.cursor()
            try:
                cursor.execute("""
                    SELECT DISTINCT partnum FROM MachineWorkCycle
                    ORDER BY partnum ASC
                """)
                rows = cursor.fetchall()
                return [row[0] for row in rows]
            finally:
                cursor.close()
                connection.close()


    
