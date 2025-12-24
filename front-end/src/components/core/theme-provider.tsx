import { ReactNode } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles"
import { useSettings } from "@/store/settings-provider/hooks";
import { createTheme } from "@/styles/theme/create-theme";
import config from "@/config";
import { Direction, PrimaryColor } from "@/styles/theme/types";

const CustomThemeProvider = ({ children }: { children: ReactNode }) => {
    const { settings } = useSettings();
    const direction = settings?.direction ?? config.app.settings.direction as Direction;
    const primaryColor = settings?.primaryColor ?? config.app.settings.primaryColor as PrimaryColor;

    const theme = createTheme({ direction, primaryColor });

    return (
        <ThemeProvider theme={theme} defaultMode={config.app.theme as "light" | "dark" | "system"}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    )
}

export { CustomThemeProvider as ThemeProvider };
