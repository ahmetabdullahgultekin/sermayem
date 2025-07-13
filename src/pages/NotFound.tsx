import React from "react";
import {Box, Container, Fade, Typography} from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./NotFound.css";

const NotFound: React.FC = () => {
    return (
        <>
            <Navbar/>
            {/* 404 içeriği fade-in animasyonu ile geliyor */}
            <Fade in={true} timeout={900}>
                <Container maxWidth="md">
                    <Box my={8} textAlign="center" sx={{position: 'relative'}}>
                        {/* 404 başlığı ve ikon */}
                        <ErrorOutlineIcon sx={{fontSize: 70, color: '#d32f2f', mb: 2, animation: 'bounce 1.2s'}}/>
                        <Typography variant="h2" color="error" gutterBottom>
                            404
                        </Typography>
                        <Typography variant="h5" gutterBottom>
                            Sayfa bulunamadı.
                        </Typography>
                        <Box sx={{
                            background: 'linear-gradient(90deg, #ffebee 0%, #fff 100%)',
                            borderRadius: 3,
                            p: 2,
                            boxShadow: 1,
                            display: 'inline-block',
                            mt: 2
                        }}>
                            <Typography variant="body2" color="error">
                                Aradığınız sayfa mevcut değil veya kaldırılmış olabilir.
                            </Typography>
                        </Box>
                    </Box>
                </Container>
            </Fade>
            <Footer/>
        </>
    );
};

export default NotFound;
