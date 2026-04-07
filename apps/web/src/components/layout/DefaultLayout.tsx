import {type ReactNode} from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Navbar from "../Navbar";
import Footer from "../Footer";

const DefaultLayout = ({children}: { children: ReactNode }) => {
    return (
        <Box display="flex" flexDirection="column" minHeight="100vh">
            <Navbar/>
            <Container maxWidth="lg" sx={{flex: 1, py: 4}}>{children}</Container>
            <Footer/>
        </Box>
    );
};

export default DefaultLayout;