import pyodbc
from logging_config import log_duration

from database import connection_string

from stoppage.models import StoppageListItem, ReasonReportItem, ReportMode

class StoppageRepository:

    def get_connection(self):
        return pyodbc.connect(connection_string)

    @log_duration(threshold_ms=2000)
    def get_stoppage_data(self,
        from_date: str | None = None,
        to_date: str | None = None,
        search: str | None = None,
        worksNo: str | None = None,
        partNo: str | None = None,
        machine: str | None = None,
        offset: int = 0,
        limit: int = 50
    ) -> list[StoppageListItem]:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            query = """
                SELECT p.id, m.machine_code, p.timestart, p.worksorder, p.partnum, u.fname, u.sname, p.timewait, s.reason FROM MachineWorkCycle p
                JOIN [User] u ON p.User_id = u.id
                JOIN Machine m ON p.Machine_id = m.id
                INNER JOIN Stops s ON p.Stops_id = s.id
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

            if machine:
                query += " AND m.machine_code = ?"
                parameters.append(machine)

            if search:
                query += " AND (m.machine_code LIKE ? OR p.worksorder LIKE ? OR p.partnum LIKE ? OR u.fname LIKE ? OR u.sname LIKE ? OR s.reason LIKE ?)"
                search_pattern = f"%{search}%"
                parameters.extend([search_pattern, search_pattern, search_pattern, search_pattern, search_pattern, search_pattern])

            query += " ORDER BY p.timestart DESC"
            
            query += " OFFSET ? ROWS"
            parameters.append(offset)
                        
            query += " FETCH NEXT ? ROWS ONLY"
            parameters.append(limit)

            cursor.execute(query, parameters)
            rows = cursor.fetchall()
            columns = [column[0] for column in cursor.description]
            stoppage_list = [StoppageListItem(**dict(zip(columns, row))) for row in rows]
            return stoppage_list
        finally:
            cursor.close()
            connection.close()


    def get_filters_worksorder(self) -> list[str]:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute("""
                SELECT DISTINCT worksorder FROM MachineWorkCycle p
                INNER JOIN Stops s ON p.Stops_id = s.id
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
                INNER JOIN Stops s ON p.Stops_id = s.id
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
                INNER JOIN Stops s ON p.Stops_id = s.id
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
                    where_content += " AND p.timestart >= ?"
                    parameters.append(from_date)

                if to_date:
                    where_content += " AND p.timestart < DATEADD(day, 1, CAST(? AS DATE))"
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
                    where_content += " AND (m.machine_code LIKE ? OR p.worksorder LIKE ? OR p.partnum LIKE ? OR s.reason LIKE ? OR u.fname LIKE ? OR u.sname LIKE ?)"
                    search_pattern = f"%{search}%"
                    parameters.extend([search_pattern, search_pattern, search_pattern, search_pattern, search_pattern, search_pattern])

                groupBy = ""
                match mode:
                    case "Reason":
                        groupBy = "s.reason"
                    case "Operator":
                        groupBy = "(u.fname + ' ' + u.sname)"
                    case "Machine":
                        groupBy = "m.machine_code"

                query = f"""
                    SELECT {groupBy} AS groupBy, COUNT(*) AS cnt, SUM(p.timewait) AS totalWait FROM MachineWorkCycle p
                    JOIN [User] u ON p.User_id = u.id
                    JOIN Machine m ON p.Machine_id = m.id
                    INNER JOIN Stops s ON p.Stops_id = s.id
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
    

