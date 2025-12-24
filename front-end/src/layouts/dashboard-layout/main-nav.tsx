import { NavItemConfig } from "@/types/nav"
import { Box, IconButton, Stack } from "@mui/material"
import { List as ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { MobileNav } from "./mobile-nav";
import { useState } from "react";

const MainNav = ({ items = [] }: { items?: NavItemConfig[] }) => {
    const [openNav, setOpenNav] = useState<boolean>(false);
    const onClose = () => {
        setOpenNav(false);
    }
    return (
        <>
            <Box component="header"
                sx={{
                    "--MainNav-background": "var(--mui-palette-background-default)",
                    "--MainNav-divider": "var(--mui-palette-divider)",
                    bgcolor: "var(--MainNav-background)",
                    left: 0,
                    position: "sticky",
                    pt: { lg: "var(--Layout-gap)" },
                    top: 0,
                    width: "100%",
                    zIndex: "var(--MainNav-zIndex)",
                    display: { md: "none" }
                }}>
                <Box sx={{
                    borderBottom: "1px solid var(--MainNav-divider)",
                    display: "flex",
                    flex: "1 1 auto",
                    minHeight: "var(--MainNav-height)",
                    px: { xs: 2, lg: 3 },
                    py: 1,
                }}>
                    <Stack direction="row" spacing={2} sx={{ alignItems: "center", flex: "1 1 auto" }}>
                        <IconButton
                            onClick={(): void => {
                                setOpenNav(true);
                            }}
                        >
                            <ListIcon color="var(--NavItem-icon-color)" />
                        </IconButton>
                    </Stack>
                </Box>
            </Box>
            <MobileNav items={items}
                onClose={onClose}
                open={openNav} />
        </>
    )
}

export default MainNav