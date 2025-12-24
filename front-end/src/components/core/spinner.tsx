import { Backdrop, GlobalStyles } from "@mui/material";
import { JSX } from "react";
import { ScaleLoader } from "react-spinners";

const Spinner = ({ loading }: { loading: boolean }): JSX.Element => {
    return (
        <>
            <GlobalStyles styles={{
                body: {
                    "--mui-palette-Backdrop-bg": "rgba(from var(--mui-palette-primary-100) r g b / 0.5)",
                }
            }} />
            <Backdrop open={loading} sx={{ zIndex: 1000 }}>
                <ScaleLoader color="var(--mui-palette-primary-300)" />
            </Backdrop>
        </>
    )
}

export default Spinner