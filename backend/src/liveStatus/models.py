from pydantic import BaseModel
from datetime import datetime

class LiveStatusPanelData(BaseModel):
    id: int
    machine_code: str
    iTemp: bool
    iQi: bool
    iData: bool
    iAlarm: bool
    iWork: bool
    stopTime: str
    qtyLeft: int
    progress: int
    timeLeft: str
    cycleTime: str
    worksOrder: str
    partNumber: str
    recipe: str
    operator: str
    efficiency: int
    UpdatedAt: datetime
