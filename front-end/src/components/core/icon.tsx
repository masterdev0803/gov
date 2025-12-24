import { Box } from "@mui/material"

const HEIGHT = 32
const WIDTH = 33

const SvgIcon = ({ icon, color = "light", height = HEIGHT, width = WIDTH, onClick = () => { } }: { icon: string, color?: string, height?: number, width?: number, onClick?: () => void }) => {
    const src = color === "dark" ? `/assets/${icon}-dark.svg` : `/assets/${icon}.svg`
    return (
        <Box alt="logo" sx={{ cursor: "pointer" }} component="img" src={src} width={width} height={height} onClick={onClick} />
    )
}

export default SvgIcon