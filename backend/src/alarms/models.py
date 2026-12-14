from pydantic import BaseModel
from typing import List 
from datetime import datetime

class AlarmListItem(BaseModel):
    id: int
    machine_code: str
    timestart: datetime
    fname: str
    sname: str
    reason: str

class FilterParameters(BaseModel):
    from_date: str | None = None
    to_date: str | None = None
    machine: str | None = None
    operator: str | None = None
    offset: int = 0
    limit: int = 50

class FilterListsData(BaseModel):
    machines: List[str]
    operators: List[str]
