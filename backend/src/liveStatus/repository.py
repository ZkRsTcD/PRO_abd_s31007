import pyodbc
from logging_config import log_duration

from database import connection_string

from liveStatus.models import LiveStatusPanelData


class LiveStatusRepository:

    def get_connection(self):
        return pyodbc.connect(connection_string)

    @log_duration(threshold_ms=2000)
    def get_live_status_data(self) -> list[LiveStatusPanelData]:
        connection = self.get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute("""SELECT 
                id, 
                machine_code, 
                iOn, 
                iTemp, 
                iQi, 
                iData, 
                i1Cycle, 
                iAlarm, 
                iWork, 
                stopTime, 
                qtyLeft, 
                progress, 
                timeLeft, 
                cycleTime, 
                worksOrder, 
                partNumber, 
                recipe, 
                operator, 
                efficiency, 
                iClean, 
                iAss, 
                UpdatedAt 
                FROM Visualization WITH (NOLOCK)
                ORDER BY machine_code
            """)
            rows = cursor.fetchall()
            columns = [column[0] for column in cursor.description]
            live_status_list = [LiveStatusPanelData(**dict(zip(columns, row))) for row in rows]
            return live_status_list
        finally:
            cursor.close()
            connection.close()


    