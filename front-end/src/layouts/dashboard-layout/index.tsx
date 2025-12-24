import { Box, GlobalStyles } from "@mui/material";
import { ReactNode, JSX } from "react";
import MainNav from "./main-nav";
import { useSettings } from "@/store/settings-provider/hooks";
import { dashboardConfig } from "@/config/dashboard";
import SideNav from "./side-nav";

const DashboardLayout = ({ children }: { children: ReactNode }): JSX.Element => {
    const { settings } = useSettings()
    const navColor = settings?.dashboardNavColor
    return (
        <div>
            <GlobalStyles styles={{
                body: {
                    "--MainNav-height": "56px",
                    "--MainNav-zIndex": 1000,
                    "--SideNav-width": "280px",
                    "--SideNav-zIndex": 1100,
                    "--MobileNav-width": "320px",
                    "--MobileNav-zIndex": 1100,
                    "--NavItem-hover-color": "var(--mui-palette-neutral-600)",
                    "--NavItem-open-color": "var(--mui-palette-neutral-600)",
                },
            }} />
            <Box
                sx={{
                    bgcolor: "var(--mui-palette-background-default)",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    minHeight: "100%",
                }}
            >
                <SideNav color={navColor} items={dashboardConfig.navItems} />
                <Box sx={{ display: "flex", flex: "1 1 auto", flexDirection: "column", pl: { lg: "var(--SideNav-width)" } }}>
                    <MainNav items={dashboardConfig.navItems} />
                    <Box component="main"
                        sx={{
                            "--Content-margin": "0 auto",
                            "--Content-maxWidth": "var(--maxWidth-xl)",
                            "--Content-paddingX": "24px",
                            "--Content-paddingY": { xs: "24px", lg: "64px" },
                            "--Content-padding": "var(--Content-paddingY) var(--Content-paddingX)",
                            "--Content-width": "100%",
                            display: "flex",
                            flex: "1 1 auto",
                            flexDirection: "column",
                        }}>
                        {
                            children
                        }
                    </Box>
                </Box>
            </Box>
        </div>
    )
}

export default DashboardLayout