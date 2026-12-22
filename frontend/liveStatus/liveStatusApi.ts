import { httpClient } from "../shared/httpClient";
import { z } from "zod";
import type { LiveStatusPanelData } from "./typesLiveStatus";
import { LiveStatusPanelDataSchema } from "./typesLiveStatus";

export const liveStatusApi = {

    getLiveStatus: async (): Promise<LiveStatusPanelData[]> => {
        const { data } = await httpClient.get('/live-status/get-all')
        return z.array(LiveStatusPanelDataSchema).parse(data);
    }

}
