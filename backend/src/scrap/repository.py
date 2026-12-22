import pyodbc
from logging_config import log_duration

from database import connection_string

from scrap.models import ScrapListItem, ReasonReportItem, ReportMode

class ScrapRepository:

    def get_connection(self):
        return pyodbc.connect(connection_string)

    @log_duration(threshold_ms=2000)
    def get_scrap_data(self,
        from_date: str | None = None,
        to_date: str | None = None,
        search: str | None = None,
        worksNo: str | None = None,
        partNo: str | None = None,
        machine: str | None = None,
        offset: int = 0,
        limit: int = 50
    ) -> list[ScrapListItem]:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            query = """
                SELECT s.id, m.machine_code, s.timestart, p.worksorder, p.partnum, u.fname, u.sname, p.quantity AS numberOfProduced, s.quantity AS numberOfScrap, sc.reason FROM ScrapRaport s
                JOIN [User] u ON s.User_id = u.id
                JOIN MachineWorkCycle p ON s.MachineWorkCycles_id = p.id
                JOIN Machine m ON p.Machine_id = m.id
                JOIN Scrap sc ON s.Scrap_id = sc.id
            """
            parameters = []

            if from_date:
                query += " AND s.timestart >= ?"
                parameters.append(from_date)

            if to_date:
                query += " AND s.timestart < DATEADD(day, 1, CAST(? AS DATE))"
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
                query += " AND (m.machine_code LIKE ? OR p.worksorder LIKE ? OR p.partnum LIKE ? OR u.fname LIKE ? OR u.sname LIKE ? OR sc.reason LIKE ?)"
                search_pattern = f"%{search}%"
                parameters.extend([search_pattern, search_pattern, search_pattern, search_pattern, search_pattern, search_pattern])

            query += " ORDER BY s.timestart DESC"
            
            query += " OFFSET ? ROWS"
            parameters.append(offset)
                        
            query += " FETCH NEXT ? ROWS ONLY"
            parameters.append(limit)

            cursor.execute(query, parameters)
            rows = cursor.fetchall()
            columns = [column[0] for column in cursor.description]
            scrap_list = [ScrapListItem(**dict(zip(columns, row))) for row in rows]
            return scrap_list
        finally:
            cursor.close()
            connection.close()

    def get_filters_worksorder(self) -> list[str]:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute("""
                SELECT DISTINCT worksorder FROM MachineWorkCycle p
                INNER JOIN ScrapRaport s ON p.id = s.MachineWorkCycles_id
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
                SELECT DISTINCT partnum FROM MachineWorkCycle p
                INNER JOIN ScrapRaport s ON p.id = s.MachineWorkCycles_id
                ORDER BY partnum ASC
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
                SELECT DISTINCT m.machine_code FROM MachineWorkCycle p
                LEFT JOIN Machine m ON p.Machine_id = m.id
                INNER JOIN ScrapRaport s ON p.id = s.MachineWorkCycles_id
                ORDER BY m.machine_code ASC
            """)
            rows = cursor.fetchall()
            return [row[0] for row in rows]
        finally:
            cursor.close()
            connection.close()


    def get_report_data(self,
        from_date: str | None = None,
        to_date: str | None = None,
        search: str | None = None,
        worksNo: str | None = None,
        partNo: str | None = None,
        machine: str | None = None,
        mode: ReportMode = "Reason"
    ) -> list[ReasonReportItem]:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            where_content = ""
            parameters = []

            if from_date:
                where_content += " AND s.timestart >= ?"
                parameters.append(from_date)

            if to_date:
                where_content += " AND s.timestart < DATEADD(day, 1, CAST(? AS DATE))"
                parameters.append(to_date)

            if worksNo:
                where_content += " AND p.worksorder = ?"
                parameters.append(worksNo)
            
            if partNo:
                where_content += " AND p.partnum = ?"
                parameters.append(partNo)

            if machine:
                where_content += " AND m.machine_code = ?"
                parameters.append(machine)

            if search:
                where_content += " AND (m.machine_code LIKE ? OR p.worksorder LIKE ? OR p.partnum LIKE ? OR u.fname LIKE ? OR u.sname LIKE ?)"
                search_pattern = f"%{search}%"
                parameters.extend([search_pattern, search_pattern, search_pattern, search_pattern, search_pattern])

            groupBy = ""
            match mode:
                case "Reason":
                    groupBy = "sc.reason"
                case "Operator":
                    groupBy = "(u.fname + ' ' + u.sname)"
                case "Machine":
                    groupBy = "m.machine_code"

                    #TU BĘDZIE INACZEJ COŚ NIECOŚ TAKŻE UWAGA PANIE KOLEGO

            query = f"""
                SELECT {groupBy} AS groupBy, SUM(s.quantity) AS cnt, SUM(p.quantity) AS prodCnt FROM ScrapRaport s
                JOIN [User] u ON s.User_id = u.id
                JOIN MachineWorkCycle p ON s.MachineWorkCycles_id = p.id
                JOIN Machine m ON p.Machine_id = m.id
                JOIN Scrap sc ON s.Scrap_id = sc.id
                WHERE 1=1{where_content}
                GROUP BY {groupBy.strip("()")}
                ORDER BY cnt DESC
            """

            cursor.execute(query, parameters)
            rows = cursor.fetchall()
            columns = [column[0] for column in cursor.description]
            report_data = [ReasonReportItem(**dict(zip(columns, row))) for row in rows]
            return report_data
        finally:
            cursor.close()
            connection.close()

