from logging_config import log_duration

from database import get_connection

from scrap.models import ScrapListItem, ReasonReportItem, ReportMode

class ScrapRepository:

    def get_connection(self):
        return get_connection()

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
                JOIN MachineWorkCycle p ON s.MachineWorkCycles_id = p.id
                JOIN [User] u ON p.User_id = u.id
                JOIN Machine m ON p.Machine_id = m.id
                JOIN Scrap sc ON s.Scrap_id = sc.id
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
                query += " AND (m.machine_code LIKE ? OR p.worksorder LIKE ? OR p.partnum LIKE ? OR u.fname LIKE ? OR u.sname LIKE ? OR sc.reason LIKE ?)"
                search_pattern = f"%{search}%"
                parameters.extend([search_pattern, search_pattern, search_pattern, search_pattern, search_pattern, search_pattern])

            query += " ORDER BY s.timestart DESC, s.id DESC"
            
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
                SELECT machine_code FROM Machine
                ORDER BY machine_code ASC
            """)
            rows = cursor.fetchall()
            return [row[0] for row in rows]
        finally:
            cursor.close()
            connection.close()


    @log_duration(threshold_ms=2000)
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
                where_content += """ AND (m.machine_code LIKE ? OR p.worksorder LIKE ? OR p.partnum LIKE ? OR u.fname LIKE ? OR u.sname LIKE ?
                    OR EXISTS (SELECT 1 FROM ScrapRaport x JOIN Scrap y ON x.Scrap_id = y.id
                    WHERE x.MachineWorkCycles_id = p.id AND y.reason LIKE ?))"""                
                search_pattern = f"%{search}%"
                parameters.extend([search_pattern, search_pattern, search_pattern, search_pattern, search_pattern, search_pattern])

            cycles_cte = f"""
                WITH cycles AS (
                    SELECT p.id, p.quantity, m.machine_code, u.id AS operator_id,
                           (u.fname + ' ' + u.sname) AS operator_name
                    FROM MachineWorkCycle p
                    JOIN Machine m ON p.Machine_id = m.id
                    JOIN [User] u ON p.User_id = u.id
                    WHERE 1=1{where_content}
                )"""

            if mode == "Reason":
                query = cycles_cte + """
                    SELECT sc.reason AS groupBy, SUM(s.quantity) AS cnt,
                           (SELECT SUM(quantity) FROM cycles) AS prodCnt
                    FROM ScrapRaport s
                    JOIN cycles c ON s.MachineWorkCycles_id = c.id
                    JOIN Scrap sc ON s.Scrap_id = sc.id
                    GROUP BY sc.reason
                    ORDER BY cnt DESC, groupBy"""
            else:
                label, group_cols = {
                    "Machine":  ("c.machine_code", "c.machine_code"),
                    "Operator": ("c.operator_name", "c.operator_id, c.operator_name"),
                }[mode]
                query = cycles_cte + f"""
                    SELECT {label} AS groupBy, COALESCE(SUM(sp.qty), 0) AS cnt, SUM(c.quantity) AS prodCnt
                    FROM cycles c
                    LEFT JOIN (SELECT MachineWorkCycles_id, SUM(quantity) AS qty
                               FROM ScrapRaport GROUP BY MachineWorkCycles_id) sp
                           ON sp.MachineWorkCycles_id = c.id
                    GROUP BY {group_cols}
                    ORDER BY cnt DESC, groupBy"""

            cursor.execute(query, parameters)
            rows = cursor.fetchall()
            columns = [column[0] for column in cursor.description]
            report_data = [ReasonReportItem(**dict(zip(columns, row))) for row in rows]
            return report_data
        finally:
            cursor.close()
            connection.close()

