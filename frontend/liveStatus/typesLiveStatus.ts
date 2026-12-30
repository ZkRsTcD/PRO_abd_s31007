import { z } from "zod";

export const LiveStatusPanelDataSchema = z.object({
    id: z.number().int(),
    machine_code: z.string(),
    iTemp: z.boolean(),
    iQi: z.boolean(),
    iData: z.boolean(),
    iAlarm: z.boolean(),
    iWork: z.boolean(),
    stopTime: z.string(),
    qtyLeft: z.number(),
    progress: z.number(),
    timeLeft: z.string(),
    cycleTime: z.string(),
    worksOrder: z.string(),
    partNumber: z.string(),
    recipe: z.string(),
    operator: z.string(),
    efficiency: z.number(),
    UpdatedAt: z.string(),
})
export type LiveStatusPanelData = z.infer<typeof LiveStatusPanelDataSchema>;

export type MachineStatus = 'RUNNING' | 'OFFLINE'

