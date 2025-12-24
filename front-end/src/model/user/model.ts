import { fetchData, putData } from "@/api/axiosInstance";
import { UserInfo } from "./schema";


export const getUserInfo = async (userId: number): Promise<UserInfo> => {
    const result = await fetchData(`/users/${userId}?populate=*`);
    const data = result.data;

    return {
        username: data.username,
        email: data.email,
    };
};


export const updateUserInfo = async (userId: number, data: UserInfo): Promise<UserInfo> => {
    const result = await putData(`/users/${userId}`, {
        data: {
            full_name: data.username,
            email: data.email
        }
    });
    const userData = result.data;
    return {
        email: userData.email,
        username: userData.username
    };
}