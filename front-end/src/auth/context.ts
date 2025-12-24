import { BasicContextType } from "@/store/base-context-type";
import { createContext } from "react";

export type User = {
    blocked: boolean,
    confirmed: boolean,
    createdAt: string,
    documentId: string,
    email: string,
    id: number,
    provider: string,
    publishedAt: string,
    updatedAt: string,
    username: string,
}

export type Auth = {
    jwt: string | undefined,
    user: User | undefined
}

export interface AuthBasicContextType extends BasicContextType {
    auth: Auth | undefined;
}

export interface AuthContextType extends AuthBasicContextType {
    loginWithAuth: () => void,
    logout: () => void,
    updateAuth: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export default AuthContext