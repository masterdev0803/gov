import { JSX, ReactNode } from "react";
import Header from "./header";
import Box from "@mui/material/Box";
import { Container } from "@mui/material";

const HomeLayout = ({ children }: { children: ReactNode }): JSX.Element => {
    return (
        <div>
            <Box sx={{ flexGrow: 1 }}>
                <Header />
                <Container sx={{ marginTop: 4 }}>
                    {
                        children
                    }
                </Container>
            </Box>
        </div>
    )
}

export default HomeLayout