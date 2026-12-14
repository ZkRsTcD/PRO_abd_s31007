from pydantic import BaseModel
from typing import List 
from datetime import datetime

class StoppageListItem(BaseModel):
    id: int
    machine_code: str
    timestart: datetime
    worksorder: str
    partnum: str
    fname: str          #User fname
    sname: str          #User sname
    timewait: int
    reason: str

class FilterParameters(BaseModel):
    from_date: str | None = None
    to_date: str | None = None
    search: str | None = None
    worksNo: str | None = None
    partNo: str | None = None
    machine: str | None = None
    offset: int = 0
    limit: int = 50

class FilterListsData(BaseModel):
    worksNos: List[str]
    partNos: List[str]
    machines: List[str]

class FilterReportParameters(BaseModel):
    from_date: str | None = None
    to_date: str | None = None
    search: str | None = None
    worksNo: str | None = None
    partNo: str | None = None
    machine: str | None = None

class ReasonReportItem(BaseModel):
    reasonName: str
    cnt: int
    totalWait: int