import Logo from "@/components/core/logo"
import { Box, Stack } from "@mui/material"
import NavGroups from "./nav-groups"
import { RouterLink } from "@/components/core/link"
import { paths } from "@/paths"
import { NavItemConfig } from "@/types/nav"
import { usePathname } from "@/hooks/use-pathname"
import { DashboardNavColor } from "@/types/settings"

const LeftNav = ({ items, onClose }: { color?: DashboardNavColor, items: NavItemConfig[], onClose?: () => void }) => {
    const pathname = usePathname();
    return (
        <>
            <Stack spacing={2} sx={{ p: 2 }}>
                <Box component={RouterLink} href={paths.home} sx={{ display: "inline-flex" }}>
                    <Logo color="dark" height={32} width={122} />
                </Box>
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
        </>
    )
}

export default LeftNav