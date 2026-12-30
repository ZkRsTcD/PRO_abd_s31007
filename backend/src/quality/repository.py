import pyodbc
from logging_config import log_duration

from database import get_connection

from quality.models import QualityListItem

class QualityRepository:

    def get_connection(self):
        return get_connection()

    @log_duration(threshold_ms=2000)
    def get_quality(self,
        from_date: str | None = None,
        to_date: str | None = None,
        search: str | None = None,
        worksNo: str | None = None,
        partNo: str | None = None,
        machine: str | None = None,
        offset: int = 0,
        limit: int = 50
    ) -> list[QualityListItem]:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            query = """
                SELECT q.id, q.MachineWorkCycles_id, m.machine_code, q.timestart, p.worksorder, p.partnum, p.quantity, p.timework, u.fname, u.sname, q.weight, q.diameter,
                CASE
                    WHEN 0 IN (q.c_length, q.c_diamet, q.n_brittle, q.n_fibrous, q.g_cut)
                        OR q.c_length IS NULL
                        OR q.c_diamet IS NULL
                        OR q.n_brittle IS NULL
                        OR q.n_fibrous IS NULL
                        OR q.g_cut IS NULL
                    THEN CAST(0 AS bit)
                    ELSE CAST(1 AS bit)
                END AS isOk,
                su.fname AS supervisor_fname,
                su.sname AS supervisor_sname
                FROM QualityInspection q
                JOIN MachineWorkCycle p ON q.MachineWorkCycles_id = p.id
                JOIN Machine m ON p.Machine_id = m.id
                JOIN [User] u ON p.User_id = u.id
                LEFT JOIN SetupInspection s ON s.QualityControl_id = q.id
                LEFT JOIN [User] su ON su.id = s.supervisor
                WHERE 1=1
            """
            parameters = []

            if from_date:
                query += " AND q.timestart >= ?"
                parameters.append(from_date)

            if to_date:
                query += " AND q.timestart < DATEADD(day, 1, CAST(? AS DATE))"
                parameters.append(to_date)

            if worksNo:
                query += " AND p.worksorder = ?"
                parameters.append(worksNo)
            
            if partNo:
                query += " AND p.partnum = ?"
                parameters.append(partNo)

            if machine:
                query += " AND m.machine_code = ?"
                parameters.append(machine)

            if search:
                query += " AND (m.machine_code LIKE ? OR p.worksorder LIKE ? OR p.partnum LIKE ? OR u.fname LIKE ? OR u.sname LIKE ? OR p.quantity LIKE ? OR q.weight LIKE ? OR q.diameter LIKE ?)"
                search_pattern = f"%{search}%"
                parameters.extend([search_pattern, search_pattern, search_pattern, search_pattern, search_pattern, search_pattern, search_pattern, search_pattern])

            query += " ORDER BY q.timestart DESC"
            
            query += " OFFSET ? ROWS"
            parameters.append(offset)
                        
            query += " FETCH NEXT ? ROWS ONLY"
            parameters.append(limit)

            cursor.execute(query, parameters)
            rows = cursor.fetchall()
            columns = [column[0] for column in cursor.description]
            quality_list = [QualityListItem(**dict(zip(columns, row))) for row in rows]
            return quality_list
        finally:
            cursor.close()
            connection.close()

    def get_filters_worksorder(self) -> list[str]:
            connection = self.get_connection()
            cursor = connection.cursor()
            try:
                cursor.execute("""
                    SELECT DISTINCT p.worksorder FROM QualityInspection q
                    JOIN MachineWorkCycle p ON q.MachineWorkCycles_id = p.id
                    ORDER BY p.worksorder ASC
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
                    SELECT DISTINCT p.partnum FROM QualityInspection q
                    JOIN MachineWorkCycle p ON q.MachineWorkCycles_id = p.id
                    ORDER BY p.partnum ASC
                """)
                rows = cursor.fetchall()
                return [row[0] for row in rows]
            finally:
                cursor.close()
                connection.close()

    def get_filters_machine(self) -> list[str]:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute("""
                SELECT DISTINCT m.machine_code FROM QualityInspection q
                LEFT JOIN MachineWorkCycle p ON q.MachineWorkCycles_id = p.id
                LEFT JOIN Machine m ON p.Machine_id = m.id
                ORDER BY m.machine_code ASC
            """)
            rows = cursor.fetchall()
            return [row[0] for row in rows]
        finally:
            cursor.close()
            connection.close()

    def get_by_id(self, quality_id: int) -> dict | None:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            query = """
                SELECT u.fname, u.sname, q.c_length, q.c_diamet, q.n_brittle, q.n_fibrous, q.g_cut FROM QualityInspection q
                JOIN MachineWorkCycle p ON q.MachineWorkCycles_id = p.id
                JOIN [User] u ON p.User_id = u.id
                WHERE q.id = ?
            """
            cursor.execute(query, quality_id)
            row = cursor.fetchone()
            if row is None:
                return None
            columns = [column[0] for column in cursor.description]
            inspection = dict(zip(columns, tuple(row)))
            return inspection
        finally:
            cursor.close()
            connection.close()
