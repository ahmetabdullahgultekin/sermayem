import React, {useState} from "react";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import HomeIcon from "@mui/icons-material/Home";
import GroupIcon from "@mui/icons-material/Group";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AssessmentIcon from "@mui/icons-material/Assessment";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import {Link} from "react-router-dom";
import {Fade, Slide} from "@mui/material";

/**
 * Sidebar componenti: Navigasyon menüsü.
 * Mobilde drawer olarak, desktop'ta sabit sidebar olarak gösterilir.
 * Hover efektleri ve animasyonlarla modernleştirildi.
 */
const Sidebar: React.FC = () => {
    const [open, setOpen] = useState(false);

    const menuItems = [
        {text: "Anasayfa", icon: <HomeIcon/>, to: "/"},
        {text: "Gruplar", icon: <GroupIcon/>, to: "/groups"},
        {text: "Vardiyalar", icon: <AccessTimeIcon/>, to: "/shifts"},
        {text: "Raporlar", icon: <AssessmentIcon/>, to: "/reports"},
    ];

    return (
        <>
            {/* Mobilde menü butonu - animasyonlu */}
            <Box
                sx={{
                    display: {xs: "flex", sm: "none"},
                    alignItems: "center",
                    p: 1,
                    bgcolor: "#fff",
                    boxShadow: 1,
                    transition: "all 0.3s ease"
                }}
            >
                <Typography
                    variant="h6"
                    sx={{
                        flexGrow: 1,
                        color: "#1976d2",
                        fontWeight: 700,
                        letterSpacing: 1
                    }}
                >
                    Sermayem
                </Typography>
                <IconButton
                    onClick={() => setOpen(true)}
                    color="inherit"
                    sx={{
                        transition: "transform 0.2s",
                        '&:hover': {transform: "rotate(90deg)"}
                    }}
                >
                    <MenuIcon/>
                </IconButton>
            </Box>

            {/* Drawer (mobilde açılır) - slide animasyonu */}
            <Drawer
                anchor="left"
                open={open}
                onClose={() => setOpen(false)}
                sx={{display: {xs: "block", sm: "none"}}}
            >
                <Slide direction="right" in={open} mountOnEnter unmountOnExit>
                    <Box
                        sx={{width: 250}}
                        role="presentation"
                        onClick={() => setOpen(false)}
                    >
                        <List>
                            {menuItems.map((item, index) => (
                                <ListItem
                                    key={item.text}
                                    component={Link}
                                    to={item.to}
                                    sx={{
                                        transition: "all 0.3s ease",
                                        '&:hover': {
                                            bgcolor: "#e3f2fd",
                                            transform: "translateX(8px)"
                                        },
                                        animationDelay: `${index * 0.1}s`
                                    }}
                                >
                                    <ListItemIcon sx={{color: "#1976d2"}}>{item.icon}</ListItemIcon>
                                    <ListItemText primary={item.text}/>
                                </ListItem>
                            ))}
                        </List>
                    </Box>
                </Slide>
            </Drawer>

            {/* Sidebar (desktop) - fade-in animasyonu */}
            <Fade in={true} timeout={800}>
                <Box
                    sx={{
                        display: {xs: "none", sm: "flex"},
                        flexDirection: "column",
                        width: 220,
                        minHeight: "100vh",
                        bgcolor: "#fff",
                        boxShadow: 1,
                        position: "sticky",
                        top: 0,
                        transition: "all 0.3s ease"
                    }}
                >
                    <Box sx={{p: 2, borderBottom: 1, borderColor: "divider"}}>
                        <Typography variant="h6" color="#1976d2" fontWeight={700} sx={{letterSpacing: 1}}>
                            Sermayem
                        </Typography>
                    </Box>
                    <List>
                        {menuItems.map((item, index) => (
                            <ListItem
                                key={item.text}
                                component={Link}
                                to={item.to}
                                sx={{
                                    transition: "all 0.3s ease",
                                    '&:hover': {
                                        bgcolor: "#e3f2fd",
                                        transform: "translateX(8px)",
                                        boxShadow: "0 2px 8px rgba(25, 118, 210, 0.2)"
                                    },
                                    animationDelay: `${index * 0.1}s`
                                }}
                            >
                                <ListItemIcon sx={{
                                    color: "#1976d2",
                                    transition: "transform 0.2s",
                                    '&:hover': {transform: "scale(1.1)"}
                                }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText primary={item.text}/>
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Fade>
        </>
    );
};

export default Sidebar;