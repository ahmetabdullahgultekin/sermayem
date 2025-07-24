import React, {useState} from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircle from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ScheduleIcon from "@mui/icons-material/Schedule";
import EuroIcon from "@mui/icons-material/Euro";
import BarChartIcon from "@mui/icons-material/BarChart";
import GroupIcon from "@mui/icons-material/Group";
import InboxIcon from "@mui/icons-material/Inbox";
import GetAppIcon from "@mui/icons-material/GetApp";
import SettingsIcon from "@mui/icons-material/Settings";
import {Link, useNavigate} from "react-router-dom";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import {useAuth} from "../hooks/useAuth";

/**
 * Navbar componenti: Navigasyon ve kullanıcı işlemleri için üst bar.
 * Hover efektleri ve animasyonlarla modernleştirildi.
 */
const Navbar: React.FC = () => {
    const navigate = useNavigate();
    const {logout} = useAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [earningsMenuAnchor, setEarningsMenuAnchor] = useState<null | HTMLElement>(null);

    const handleEarningsMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setEarningsMenuAnchor(event.currentTarget);
    };

    const handleEarningsMenuClose = () => {
        setEarningsMenuAnchor(null);
    };

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/home");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    const menuItems = [
        {label: "Dashboard", path: "/dashboard", icon: <DashboardIcon/>},
        {label: "Vardiya Seçimi", path: "/shift-selection", icon: <ScheduleIcon/>},
        {label: "Günlük Kazançlar", path: "/daily-earnings", icon: <EuroIcon/>},
        {label: "Aylık Kazançlar", path: "/monthly-earnings", icon: <EuroIcon/>},
        {label: "İstatistikler", path: "/statistics", icon: <BarChartIcon/>},
        {label: "Grup Yönetimi", path: "/group", icon: <GroupIcon/>},
        {label: "Gelen Kutusu", path: "/inbox", icon: <InboxIcon/>},
        {label: "Rapor Dışa Aktar", path: "/export", icon: <GetAppIcon/>},
        {label: "Kesinti Yönetimi", path: "/deduction-management", icon: <SettingsIcon/>}
    ];

    return (
        <AppBar position="sticky" color="default" elevation={1} sx={{zIndex: 1201, transition: 'box-shadow 0.3s'}}>
            <Toolbar>
                <Typography
                    variant="h6"
                    component={Link}
                    to="/home"
                    sx={{
                        flexGrow: 1,
                        textDecoration: "none",
                        color: "#1976d2",
                        fontWeight: 700,
                        letterSpacing: 1,
                        transition: 'color 0.2s',
                        '&:hover': {color: '#0d47a1'}
                    }}
                >
                    Sermayem
                </Typography>

                {/* Desktop Menu */}
                <Box sx={{display: {xs: "none", md: "flex"}, gap: 1}}>
                    <Button
                        component={Link}
                        to="/dashboard"
                        color="inherit"
                        startIcon={<DashboardIcon/>}
                        sx={{
                            fontWeight: 500,
                            transition: 'background 0.2s, color 0.2s',
                            '&:hover': {background: '#e3f2fd', color: '#1976d2'}
                        }}
                    >
                        Dashboard
                    </Button>

                    <Button
                        component={Link}
                        to="/shift-selection"
                        color="inherit"
                        startIcon={<ScheduleIcon/>}
                        sx={{
                            fontWeight: 500,
                            transition: 'background 0.2s, color 0.2s',
                            '&:hover': {background: '#e3f2fd', color: '#1976d2'}
                        }}
                    >
                        Vardiya
                    </Button>

                    <Button
                        color="inherit"
                        startIcon={<EuroIcon/>}
                        onClick={handleEarningsMenuOpen}
                        sx={{
                            fontWeight: 500,
                            transition: 'background 0.2s, color 0.2s',
                            '&:hover': {background: '#e3f2fd', color: '#1976d2'}
                        }}
                    >
                        Kazançlar
                    </Button>

                    <Menu
                        anchorEl={earningsMenuAnchor}
                        open={Boolean(earningsMenuAnchor)}
                        onClose={handleEarningsMenuClose}
                    >
                        <MenuItem component={Link} to="/daily-earnings" onClick={handleEarningsMenuClose}>
                            Günlük Kazançlar
                        </MenuItem>
                        <MenuItem component={Link} to="/monthly-earnings" onClick={handleEarningsMenuClose}>
                            Aylık Kazançlar
                        </MenuItem>
                    </Menu>

                    <Button
                        component={Link}
                        to="/statistics"
                        color="inherit"
                        startIcon={<BarChartIcon/>}
                        sx={{
                            fontWeight: 500,
                            transition: 'background 0.2s, color 0.2s',
                            '&:hover': {background: '#e3f2fd', color: '#1976d2'}
                        }}
                    >
                        İstatistik
                    </Button>

                    <Button
                        component={Link}
                        to="/group"
                        color="inherit"
                        startIcon={<GroupIcon/>}
                        sx={{
                            fontWeight: 500,
                            transition: 'background 0.2s, color 0.2s',
                            '&:hover': {background: '#e3f2fd', color: '#1976d2'}
                        }}
                    >
                        Grup
                    </Button>

                    <Button
                        component={Link}
                        to="/inbox"
                        color="inherit"
                        startIcon={<InboxIcon/>}
                        sx={{
                            fontWeight: 500,
                            transition: 'background 0.2s, color 0.2s',
                            '&:hover': {background: '#e3f2fd', color: '#1976d2'}
                        }}
                    >
                        Gelen Kutusu
                    </Button>

                    <Button
                        component={Link}
                        to="/profile"
                        color="inherit"
                        startIcon={<AccountCircle/>}
                        sx={{
                            fontWeight: 500,
                            transition: 'background 0.2s, color 0.2s',
                            '&:hover': {background: '#e3f2fd', color: '#1976d2'}
                        }}
                    >
                        Profil
                    </Button>

                    <Button
                        color="inherit"
                        startIcon={<LogoutIcon/>}
                        onClick={handleLogout}
                        sx={{
                            fontWeight: 500,
                            transition: 'background 0.2s, color 0.2s',
                            '&:hover': {background: '#ffebee', color: '#d32f2f'}
                        }}
                    >
                        Çıkış
                    </Button>
                </Box>

                {/* Mobile Menu Button */}
                <Box sx={{display: {xs: "flex", md: "none"}}}>
                    <IconButton
                        color="inherit"
                        edge="end"
                        onClick={toggleMobileMenu}
                        sx={{transition: 'transform 0.2s', '&:active': {transform: 'scale(1.1)'}}}
                    >
                        <MenuIcon/>
                    </IconButton>
                </Box>
            </Toolbar>

            {/* Mobile Drawer */}
            <Drawer
                anchor="right"
                open={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
                sx={{
                    display: {xs: "block", md: "none"},
                    '& .MuiDrawer-paper': {width: 250}
                }}
            >
                <Box sx={{p: 2}}>
                    <Typography variant="h6" sx={{fontWeight: 'bold', color: '#1976d2', mb: 2}}>
                        Sermayem
                    </Typography>
                    <Divider/>
                </Box>
                <List>
                    {menuItems.map((item) => (
                        <ListItem
                            key={item.path}
                            component={Link}
                            to={item.path}
                            onClick={() => setMobileMenuOpen(false)}
                            sx={{
                                '&:hover': {background: '#e3f2fd'}
                            }}
                        >
                            <ListItemIcon sx={{color: '#1976d2'}}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText primary={item.label}/>
                        </ListItem>
                    ))}
                    <Divider/>
                    <ListItem
                        component={Link}
                        to="/profile"
                        onClick={() => setMobileMenuOpen(false)}
                        sx={{
                            '&:hover': {background: '#e3f2fd'}
                        }}
                    >
                        <ListItemIcon sx={{color: '#1976d2'}}>
                            <AccountCircle/>
                        </ListItemIcon>
                        <ListItemText primary="Profil"/>
                    </ListItem>
                    <ListItem
                        onClick={() => {
                            setMobileMenuOpen(false);
                            handleLogout();
                        }}
                        sx={{
                            '&:hover': {background: '#ffebee'}
                        }}
                    >
                        <ListItemIcon sx={{color: '#d32f2f'}}>
                            <LogoutIcon/>
                        </ListItemIcon>
                        <ListItemText primary="Çıkış" sx={{color: '#d32f2f'}}/>
                    </ListItem>
                </List>
            </Drawer>
        </AppBar>
    );
};

export default Navbar;