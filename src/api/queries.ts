import {api} from "../api/client";
import type { Shipment } from "../interfaces/Shipment";
import type { ApiResponse,ApiError } from "../interfaces/api";



const getShipmentsQuery = async ():Promise<Shipment[]>=>{

    try {
        const response = await api.get("/user/shipments");
        const data: ApiResponse<{ shipments: Shipment[] }> = response.data;
        return data.data.shipments;
        
    } catch (error) {
        const apiError = (error as any).response?.data as ApiError;
        throw new Error(apiError?.message || "Failed to fetch shipments");
    }

};




export default {getShipmentsQuery};