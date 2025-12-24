import { Box } from "@mui/material"

const HEIGHT = 60
const WIDTH = 100

const Logo = ({ color = "light", height = HEIGHT, width = WIDTH, onClick = () => { } }: { color?: string, height?: number, width?: number, onClick?: () => void }) => {
    const src = color === "dark" ? "/assets/logo-dark.svg" : "/assets/logo.svg"
    return (
        <Box alt="logo" sx={{ cursor: "pointer" }} component="img" src={src} width={width} height={height} onClick={onClick} />
    )
}

export default Logo