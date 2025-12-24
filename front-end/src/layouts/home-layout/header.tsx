import { MouseEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import { Box, Button, ButtonGroup, MenuItem } from "@mui/material";
import { useAuth } from "@/auth/hooks";
import AccountCircle from '@mui/icons-material/AccountCircle';
import Logo from "@/components/core/logo";
import { useTranslation } from "react-i18next";

const Header = () => {
    const { auth } = useAuth()
    const navigate = useNavigate()
    const { t } = useTranslation()
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
    const handleProfile = () => {
        navigate("/profile")
    }
    const handleHome = () => {
        navigate(auth ? "/dashboard" : "/")
    }
    const handleLogout = () => {
        navigate("/logout")
    }
    const handleSignin = () => {
        navigate("/login")
    }
    const handleMenu = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget)
    }
    const handleClose = () => {
        setAnchorEl(null)
    }
    return (
        <AppBar
            position="static"
            sx={{
                bgcolor: "var(--mui-palette-primary-50)",
                color: "var(--mui-palette-common-white)",
                zIndex: "var(--MainNav-zIndex)",
            }}>
            <Toolbar>
                <Box component="div" sx={{ flexGrow: 1 }}>
                    <Logo color="dark" onClick={handleHome} />
                </Box>
                {
                    auth === undefined ? (
                        <div>
                            <ButtonGroup variant="contained" aria-label="Basic button group">
                                <Button onClick={handleSignin}>
                                    {t("login")}
                                </Button>
                            </ButtonGroup>
                        </div>
                    ) : (
                        <div>
                            <IconButton
                                size="large"
                                aria-label="account of current user"
                                aria-controls="menu-appbar"
                                aria-haspopup="true"
                                onClick={handleMenu}
                                color="inherit">
                                <AccountCircle />
                            </IconButton>
                            <Menu
                                id="menu-appbar"
                                anchorEl={anchorEl}
                                anchorOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right'
                                }}
                                keepMounted
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right'
                                }}
                                open={Boolean(anchorEl)}
                                onClose={handleClose}>
                                <MenuItem onClick={handleProfile}>
                                    {t("profile")}
                                </MenuItem>
                                <MenuItem onClick={handleLogout}>
                                    {t("logout")}
                                </MenuItem>
                            </Menu>
                        </div>
                    )
                }
            </Toolbar>
        </AppBar>
    )
}

export default Header