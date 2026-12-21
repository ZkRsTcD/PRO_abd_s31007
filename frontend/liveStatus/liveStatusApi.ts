import axios from "axios";
import { z } from "zod";
import type { LiveStatusPanelData } from "./typesLiveStatus";
import { LiveStatusPanelDataSchema } from "./typesLiveStatus";

const httpClient = axios.create({
    baseURL: 'http://localhost:8080',
    headers: { 'Content-Type': 'application/json' }
})

export const liveStatusApi = {

    getLiveStatus: async (): Promise<LiveStatusPanelData[]> => {
        const { data } = await httpClient.get('/live-status/get-all')
        return z.array(LiveStatusPanelDataSchema).parse(data);
    }

}
