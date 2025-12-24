import Logo from "@/components/core/logo"
import { Box, Button, Stack, useColorScheme } from "@mui/material"
import NavGroups from "./nav-groups"
import { RouterLink } from "@/components/core/link"
import { paths } from "@/paths"
import { NavItemConfig } from "@/types/nav"
import { usePathname } from "@/hooks/use-pathname"
import { navColorStyles } from "./styles"
import { DashboardNavColor } from "@/types/settings"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"
import { SignOut } from "@phosphor-icons/react/dist/ssr/SignOut";

const SideNav = ({ color = "evident", items, onClose }: { color?: DashboardNavColor, items: NavItemConfig[], onClose?: () => void }) => {
    const { t } = useTranslation()
    const pathname = usePathname();
    const { colorScheme = "light" } = useColorScheme();
    const styles = navColorStyles[colorScheme][color];
    const navigate = useNavigate()
    const onLogout = () => {
        navigate("/logout")
    }
    return (
        <Box
            sx={{
                ...styles,
                bgcolor: "var(--SideNav-background)",
                borderRight: "var(--SideNav-border)",
                color: "var(--SideNav-color)",
                display: { xs: "none", lg: "flex" },
                flexDirection: "column",
                height: "100%",
                left: 0,
                position: "fixed",
                top: 0,
                width: "var(--SideNav-width)",
                zIndex: "var(--SideNav-zIndex)",
            }}
        >
            <Stack spacing={2} sx={{ p: 2 }}>
                <div>
                    <Box component={RouterLink} href={paths.home} sx={{ display: "inline-flex" }}>
                        <Logo color="dark" height={32} width={122} />
                    </Box>
                </div>
            </Stack>
            <Box component="nav"
                sx={{
                    flex: "1 1 auto",
                    overflowY: "auto",
                    p: 2,
                    scrollbarWidth: "none",
                    "&::-webkit-scrollbar": { display: "none" },
                }}>
                <NavGroups items={items} onClose={onClose} pathname={pathname} />
            </Box>
            <Stack spacing={2} padding={2}>
                <Button
                    onClick={onLogout}>
                    <Stack direction="row" sx={{ width: "100%" }} spacing={1} alignItems="center" justifyContent="flex-start">
                        <SignOut />
                        {t("logout")}
                    </Stack>
                </Button>
            </Stack>
        </Box>
    )
}

export default SideNav