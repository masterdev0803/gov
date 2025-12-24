import { ResponseResult } from "../api/axios";
import { warning } from "../log";
import redis from "./index";
import { AxiosRequestConfig } from "axios";
export const storeCash = async (options: AxiosRequestConfig, response: ResponseResult) => {
    try {
        const { method, url, data } = options;
        const key = `${method}-${url}-${JSON.stringify(data)}`;
        await redis.setEx(key, 60 * 60 * 24, JSON.stringify(response));
    } catch (err) {
        warning(`Redis Chash error: ${err}`);
    }
}

export const getCash = async (options: AxiosRequestConfig): Promise<ResponseResult> => {
    try {
        const { method, url, data } = options;
        const key = `${method}-${url}-${JSON.stringify(data)}`;
        const result = await redis.get(key);
        return result ? JSON.parse(result as string) : null;
    } catch (err) {
        warning(`Redis Chash error: ${err}`);
    }
}