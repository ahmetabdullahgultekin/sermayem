import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import {Fade} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";

/**
 * Footer componenti: Sayfa altında telif hakkı ve site bilgilerini gösteren modern footer.
 * Fade-in animasyonu ve kalp ikonu ile güzelleştirildi.
 */
const Footer: React.FC = () => {
    return (
        <Fade in={true} timeout={1200}>
            <Box
                component="footer"
                sx={{
                    bgcolor: "linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)",
                    color: "#757575",
                    textAlign: "center",
                    py: 3,
                    mt: 8,
                    fontSize: {xs: 12, sm: 14},
                    width: "100%",
                    borderTop: "1px solid #e0e0e0",
                    transition: "all 0.3s ease-in-out",
                    '&:hover': {
                        bgcolor: "#eeeeee",
                        transform: "translateY(-2px)",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                    }
                }}
            >
                <Typography variant="body2" sx={{mb: 1}}>
                    © {new Date().getFullYear()} Sermayem. Tüm hakları saklıdır.
                </Typography>
                <Typography variant="caption"
                            sx={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5}}>
                    Made with <FavoriteIcon sx={{fontSize: 16, color: '#e91e63', animation: 'pulse 2s infinite'}}/> for
                    better financial management
                </Typography>
            </Box>
        </Fade>
    );
};

export default Footer;