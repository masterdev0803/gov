import { Settings, SettingsContextType } from "./context";
import config from "@/config";
import { useStoreState } from "zustand-x";
import { SettingsStore } from "./store";

export const useSettings = (): SettingsContextType => {
    const [settings, setSettings] = useStoreState(SettingsStore, "settings")
    const [loading, setLoading] = useStoreState(SettingsStore, "loading")
    const [error, setError] = useStoreState(SettingsStore, "error")
    const loadSettings = () => {
        setLoading(true)
        try {
            setSettings(config.app.settings as Settings)
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            } else {
                setError(`${error}`)
            }
        } finally {
            setLoading(false)
        }
    }
    return {
        settings,
        loading,
        error,
        loadSettings
    }
}