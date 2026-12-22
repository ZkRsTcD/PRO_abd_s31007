from datetime import datetime
from pydantic import BaseModel
from typing import List


class RecipeListItem(BaseModel):
    id: int
    machine_code: str
    timestart: datetime
    User_id: int
    name: str
    fname: str
    sname: str
    isActive: bool

class RecipeDetails(BaseModel):
    #id: int
    #source: int
    Machine_id: int
    #timestart: datetime
    #User_id: int
    name: str
    moves: int
    distance: int
    airFlow: int
    airTemp: int
    screwSpeed: int
    rollerPress: int
    water: int
    carrSpeed: int
    rotatSpeed: int
    tempZone1: int
    tempZone2: int
    tempZone3: int
    tempZone4: int
    tempDie: int
    stbExtrSpeed: int
    stbScrwSpeed: int
    stbAirFlow: int
    stbAirTemp: int
    carrRetDelBott: int
    carrRetDelTop: int
    carrAccDcc: int
    diameterEmpt: float
    diameterLoad: int
    cuttBladeSpeed: int
    cuttRotatSpeed: int
    cuttFinishTime: int
    cabAirTempSett: int
    cabAirTempAlm: int
    optCarbon: int
    optCoreless: int
    #isActive: bool

class SuccessResponse(BaseModel):
    status: str = "success"
    message: str

class RecipeUpdateRequest():
    id: int

class FilterParameters(BaseModel):
    from_date: str | None = None
    to_date: str | None = None
    search: str | None = None
    machine: str | None = None
    offset: int = 0
    limit: int = 50

class FilterListsData(BaseModel):
    machines: List[str]
    