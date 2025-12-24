import axios from "axios";
import { LoginData,SignupData } from "@/types/auth";

const API_BASE_URL = "http://localhost"

export const loginUser = async (credential:LoginData) => {
    const response = await axios.post(`${API_BASE_URL}/login`, credential);
    return response.data;
}

export const signupUser = async (userData:SignupData) => {
    const response =  await axios.post(`${API_BASE_URL}/signup`, userData);
    return response;
}