
export interface Recipe {
    id: number;
    machine_code: string;
    timestart: string; //Dates comes through JSON as strings
    User_id: number;
    name: string;
    fname: string;
    sname: string;
}

export interface RecipeDetails{
    id: number;
    source: number;
    machine_code: string;
    timestart: string;
    User_id: number;
    name: string
    moves: number;
    distance: number;
    airFlow: number;
    airTemp: number;
    screwSpeed: number;
    rollerPress: number;
    water: number;
    carrSpeed: number;
    rotatSpeed: number;
    tempZone1: number;
    tempZone2: number;
    tempZone3: number;
    tempZone4: number;
    tempDie: number;
    stbExtrSpeed: number;
    stbScrwSpeed: number;
    stbAirFlow: number;
    stbAirTemp: number;
    carrRetDelBott: number;
    carrRetDelTop: number;
    carrAccDcc: number;
    diameterEmpt: number; //Uwaga na to. W tabeli jest decimal, a nie int
    diameterLoad: number;
    cuttBladeSpeed: number;
    cuttRotatSpeed: number;
    cuttFinishTime: number;
    cabAirTempSett: number;
    cabAirTempAlm: number;
    optCarbon: number;
    optCoreless: number;
}

export interface RecipeDetailsForm{
    // id: number;
    // source: number;
    // machine_code: string;
    // timestart: string;
    // User_id: number;
    // name: string
    moves: number;
    distance: number;
    airFlow: number;
    airTemp: number;
    screwSpeed: number;
    rollerPress: number;
    water: number;
    carrSpeed: number;
    rotatSpeed: number;
    tempZone1: number;
    tempZone2: number;
    tempZone3: number;
    tempZone4: number;
    tempDie: number;
    stbExtrSpeed: number;
    stbScrwSpeed: number;
    stbAirFlow: number;
    stbAirTemp: number;
    carrRetDelBott: number;
    carrRetDelTop: number;
    carrAccDcc: number;
    diameterEmpt: number; //Uwaga na to. W tabeli jest decimal, a nie int
    diameterLoad: number;
    cuttBladeSpeed: number;
    cuttRotatSpeed: number;
    cuttFinishTime: number;
    cabAirTempSett: number;
    cabAirTempAlm: number;
    optCarbon: number;
    optCoreless: number;
}

export interface FilterParameters {
    fromDate?: string;
    toDate?: string;
    search?: string;
    machine?: string;
    offset: number;
    limit: number;
}

export interface FilterListsData {
    machines: string[];
}
