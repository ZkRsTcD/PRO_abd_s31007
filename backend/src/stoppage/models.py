from pydantic import BaseModel
from typing import List 
from datetime import datetime
from typing import Literal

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

ReportMode = Literal["Reason", "Operator", "Machine"]
class FilterReportParameters(BaseModel):
    from_date: str | None = None
    to_date: str | None = None
    search: str | None = None
    worksNo: str | None = None
    partNo: str | None = None
    machine: str | None = None
    mode: ReportMode = "Reason"

class ReasonReportItem(BaseModel):
    groupBy: str
    cnt: int
    totalWait: int
