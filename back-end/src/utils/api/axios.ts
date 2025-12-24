import axios, { AxiosRequestConfig } from "axios";
import { getCash, storeCash } from "../redis/axios-cash";

export interface ResponseResult {
    status: number,
    data: any,
    headers: {
        "content-disposition": string,
        "last-modified": any
    }
}

export const sendRequest = async (options: AxiosRequestConfig): Promise<ResponseResult> => {
    const cashedData = await getCash(options)
    if (cashedData) {
        return cashedData
    }
    try {
        const response = await axios.request(options)
        const result = {
            status: response.status,
            data: response.data,
            headers: {
                "content-disposition": response.headers["content-disposition"],
                "last-modified": response.headers["last-modified"]
            }
        }
        await storeCash(options, result)
        return result
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.response) {
                throw new Error(`Response error:,${error.response.status}, ${error.response.data}`);
            } else if (error.request) {
                throw new Error(`Request error:, ${error.request}`);
            } else {
                throw new Error(`Error message:, ${error.message}`);
            }
        } else {
            throw new Error(`Unexpected error:, ${error}`);
        }
    }
}