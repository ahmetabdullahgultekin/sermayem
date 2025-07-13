import {type ReactNode} from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Sidebar from "../Sidebar";

const SidebarLayout = ({children}: { children: ReactNode }) => {
    return (
        <Box display="flex" minHeight="100vh">
            <Sidebar/>
            <Container maxWidth="lg" sx={{flex: 1, py: 4}}>{children}</Container>
        </Box>
    );
};

export default SidebarLayout;