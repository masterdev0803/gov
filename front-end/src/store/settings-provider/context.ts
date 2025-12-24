import { createContext } from "react";
import { Direction, PrimaryColor } from "@/styles/theme/types"
import { DashboardNavColor } from "@/types/settings";
import { BasicContextType } from "../base-context-type";

export type Settings = {
    direction: Direction,
    primaryColor: PrimaryColor,
    language: string,
    dashboardNavColor: DashboardNavColor
}

export interface SettingsBasicContextType extends BasicContextType {
    settings: Settings | undefined,
}

export interface SettingsContextType extends SettingsBasicContextType {
    loadSettings: () => void
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined)

export default SettingsContext