import { z } from "zod";

export const RecipeSchema = z.object({
    id: z.number().int(),
    machine_code: z.string(),
    timestart: z.string(), // JSON zwraca daty jako stringi
    User_id: z.number().int(),
    name: z.string(),
    fname: z.string(),
    sname: z.string(),
    isActive: z.boolean()
});
export type Recipe = z.infer<typeof RecipeSchema>;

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
    diameterEmpt: number;
    diameterLoad: number;
    cuttBladeSpeed: number;
    cuttRotatSpeed: number;
    cuttFinishTime: number;
    cabAirTempSett: number;
    cabAirTempAlm: number;
    optCarbon: number;
    optCoreless: number;
    //isActive: boolean;
}

export interface RecipeDetailsForm{
    // id: number;
    // source: number;
    // machine_code: string;
    // timestart: string;
    // User_id: number;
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
    diameterEmpt: number;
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

export const FilterListsDataSchema = z.object({
    machines: z.array(z.string())
})
export type FilterListsData = z.infer<typeof FilterListsDataSchema>;
