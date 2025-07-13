import React, {useEffect, useState} from "react";
import {
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Container,
    Grid,
    LinearProgress,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Paper,
    Typography
} from "@mui/material";
import {motion} from "framer-motion";
import {useNavigate} from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GroupIcon from "@mui/icons-material/Group";
import ScheduleIcon from "@mui/icons-material/Schedule";
import PaymentIcon from "@mui/icons-material/Payment";
import BarChartIcon from "@mui/icons-material/BarChart";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingIcon from "@mui/icons-material/Pending";
import InboxIcon from "@mui/icons-material/Inbox";
import GetAppIcon from "@mui/icons-material/GetApp";
import "./Dashboard.css";
import SettingsIcon from "@mui/icons-material/Settings";

/**
 * Modern Dashboard componenti - Doktor ana ekranı
 * Sermaye takibi, vardiya bilgileri ve grup yönetimi
 */
const Dashboard: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const containerVariants = {
        hidden: {opacity: 0},
        visible: {
            opacity: 1,
            transition: {
                duration: 0.8,
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: {y: 30, opacity: 0},
        visible: {
            y: 0,
            opacity: 1,
            transition: {duration: 0.6}
        }
    };

    // Mock data - gerçek uygulamada API'den gelecek
    const currentUser = {
        name: "Dr. Ahmet Yılmaz",
        title: "Prof. Dr.",
        branch: "Kardiyoloji",
        hospital: "Ankara Şehir Hastanesi",
        emailVerified: true
    };

    const monthlyStats = {
        totalEarnings: 45750,
        shiftsWorked: 18,
        targetShifts: 20,
        groupEarnings: 156000,
        pendingPayments: 3250
    };

    const recentShifts = [
        {date: "13 Temmuz", type: "Gündüz", hours: "08:00-16:00", status: "Tamamlandı", earnings: 2500},
        {date: "12 Temmuz", type: "Gece", hours: "20:00-08:00", status: "Tamamlandı", earnings: 3500},
        {date: "10 Temmuz", type: "Gündüz", hours: "08:00-16:00", status: "Tamamlandı", earnings: 2500},
        {date: "14 Temmuz", type: "Mesai", hours: "16:00-20:00", status: "Beklemede", earnings: 1250}
    ];

    const notifications = [
        {type: "payment", message: "Haziran maaşınız hesabınıza yatırıldı", time: "2 saat önce"},
        {type: "shift", message: "15 Temmuz gece vardiyası onaylandı", time: "5 saat önce"},
        {type: "group", message: "Grup toplantısı 16 Temmuz 14:00", time: "1 gün önce"}
    ];

    return (
        <>
            <Navbar/>

            {/* Hero Section */}
            <Box
                sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    py: 4,
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
                        animation: 'float 8s ease-in-out infinite'
                    }
                }}
            >
                <Container maxWidth="lg">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate={isVisible ? "visible" : "hidden"}
                    >
                        <motion.div variants={itemVariants}>
                            <Box sx={{display: 'flex', alignItems: 'center', gap: 2, mb: 2}}>
                                <Avatar
                                    sx={{
                                        width: 60,
                                        height: 60,
                                        background: 'rgba(255, 255, 255, 0.2)',
                                        fontSize: '1.5rem'
                                    }}
                                >
                                    {currentUser.name.split(' ').map(n => n[0]).join('')}
                                </Avatar>
                                <Box>
                                    <Typography variant="h4" sx={{fontWeight: 700, mb: 0.5}}>
                                        Hoş geldiniz, {currentUser.name}
                                    </Typography>
                                    <Box sx={{display: 'flex', gap: 1, alignItems: 'center'}}>
                                        <Chip
                                            label={`${currentUser.title} ${currentUser.branch}`}
                                            sx={{background: 'rgba(255, 255, 255, 0.2)', color: 'white'}}
                                        />
                                        <Chip
                                            label={currentUser.hospital}
                                            sx={{background: 'rgba(255, 255, 255, 0.2)', color: 'white'}}
                                        />
                                        {currentUser.emailVerified && (
                                            <Chip
                                                icon={<CheckCircleIcon/>}
                                                label="Doğrulanmış"
                                                sx={{background: 'rgba(76, 175, 80, 0.2)', color: 'white'}}
                                            />
                                        )}
                                    </Box>
                                </Box>
                            </Box>
                        </motion.div>
                    </motion.div>
                </Container>
            </Box>

            {/* Main Dashboard Content */}
            <Container maxWidth="lg" sx={{py: 4}}>
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isVisible ? "visible" : "hidden"}
                >
                    {/* Aylık İstatistikler */}
                    <motion.div variants={itemVariants}>
                        <Typography variant="h5" sx={{mb: 3, fontWeight: 600}}>
                            Temmuz 2025 Özeti
                        </Typography>
                        <Grid container spacing={3} sx={{mb: 4}}>
                            <Grid size={{xs: 12, md: 6, lg: 3}}>
                                <Card sx={{
                                    height: '100%',
                                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                    color: 'white'
                                }}>
                                    <CardContent>
                                        <Box sx={{display: 'flex', alignItems: 'center', gap: 2}}>
                                            <TrendingUpIcon sx={{fontSize: 40}}/>
                                            <Box>
                                                <Typography variant="h4" sx={{fontWeight: 700}}>
                                                    ₺{monthlyStats.totalEarnings.toLocaleString()}
                                                </Typography>
                                                <Typography variant="body2" sx={{opacity: 0.9}}>
                                                    Toplam Kazanç
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                            <Grid size={{xs: 12, md: 6, lg: 3}}>
                                <Card sx={{
                                    height: '100%',
                                    background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                                    color: 'white'
                                }}>
                                    <CardContent>
                                        <Box sx={{display: 'flex', alignItems: 'center', gap: 2}}>
                                            <ScheduleIcon sx={{fontSize: 40}}/>
                                            <Box>
                                                <Typography variant="h4" sx={{fontWeight: 700}}>
                                                    {monthlyStats.shiftsWorked}/{monthlyStats.targetShifts}
                                                </Typography>
                                                <Typography variant="body2" sx={{opacity: 0.9}}>
                                                    Vardiya Sayısı
                                                </Typography>
                                                <LinearProgress
                                                    variant="determinate"
                                                    value={(monthlyStats.shiftsWorked / monthlyStats.targetShifts) * 100}
                                                    sx={{mt: 1, backgroundColor: 'rgba(255,255,255,0.3)'}}
                                                />
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                            <Grid size={{xs: 12, md: 6, lg: 3}}>
                                <Card sx={{
                                    height: '100%',
                                    background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
                                    color: '#333'
                                }}>
                                    <CardContent>
                                        <Box sx={{display: 'flex', alignItems: 'center', gap: 2}}>
                                            <GroupIcon sx={{fontSize: 40}}/>
                                            <Box>
                                                <Typography variant="h4" sx={{fontWeight: 700}}>
                                                    ₺{monthlyStats.groupEarnings.toLocaleString()}
                                                </Typography>
                                                <Typography variant="body2" sx={{opacity: 0.8}}>
                                                    Grup Toplam
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                            <Grid size={{xs: 12, md: 6, lg: 3}}>
                                <Card sx={{
                                    height: '100%',
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    color: 'white'
                                }}>
                                    <CardContent>
                                        <Box sx={{display: 'flex', alignItems: 'center', gap: 2}}>
                                            <PendingIcon sx={{fontSize: 40}}/>
                                            <Box>
                                                <Typography variant="h4" sx={{fontWeight: 700}}>
                                                    ₺{monthlyStats.pendingPayments.toLocaleString()}
                                                </Typography>
                                                <Typography variant="body2" sx={{opacity: 0.9}}>
                                                    Bekleyen Ödeme
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>
                    </motion.div>

                    {/* Son Vardiyalar ve Bildirimler */}
                    <Grid container spacing={4}>
                        {/* Son Vardiyalar */}
                        <Grid size={{xs: 12, lg: 8}}>
                            <motion.div variants={itemVariants}>
                                <Paper sx={{p: 3, height: '100%'}}>
                                    <Typography variant="h6" sx={{mb: 2, fontWeight: 600}}>
                                        Son Vardiyalar
                                    </Typography>
                                    <List>
                                        {recentShifts.map((shift, index) => (
                                            <ListItem
                                                key={index}
                                                sx={{
                                                    border: '1px solid #f0f0f0',
                                                    borderRadius: 2,
                                                    mb: 1,
                                                    '&:hover': {backgroundColor: '#f9f9f9'}
                                                }}
                                            >
                                                <ListItemIcon>
                                                    <CalendarTodayIcon color="primary"/>
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={`${shift.date} - ${shift.type}`}
                                                    secondary={`${shift.hours} • ₺${shift.earnings.toLocaleString()}`}
                                                />
                                                <Chip
                                                    label={shift.status}
                                                    color={shift.status === 'Tamamlandı' ? 'success' : 'warning'}
                                                    variant="outlined"
                                                    size="small"
                                                />
                                            </ListItem>
                                        ))}
                                    </List>
                                    <Button
                                        variant="outlined"
                                        fullWidth
                                        sx={{mt: 2}}
                                        onClick={() => navigate('/shifts')}
                                    >
                                        Tüm Vardiyaları Görüntüle
                                    </Button>
                                </Paper>
                            </motion.div>
                        </Grid>

                        {/* Bildirimler */}
                        <Grid size={{xs: 12, lg: 4}}>
                            <motion.div variants={itemVariants}>
                                <Paper sx={{p: 3, height: '100%'}}>
                                    <Typography variant="h6" sx={{mb: 2, fontWeight: 600}}>
                                        Bildirimler
                                    </Typography>
                                    <List>
                                        {notifications.map((notification, index) => (
                                            <ListItem key={index} sx={{px: 0, py: 1}}>
                                                <ListItemIcon>
                                                    {notification.type === 'payment' && <PaymentIcon color="success"/>}
                                                    {notification.type === 'shift' && <ScheduleIcon color="primary"/>}
                                                    {notification.type === 'group' && <GroupIcon color="warning"/>}
                                                </ListItemIcon>
                                                <ListItemText>
                                                    <Typography variant="body2" sx={{fontSize: '0.9rem'}}>
                                                        {notification.message}
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary"
                                                                sx={{fontSize: '0.8rem'}}>
                                                        {notification.time}
                                                    </Typography>
                                                </ListItemText>
                                            </ListItem>
                                        ))}
                                    </List>
                                    <Button
                                        variant="outlined"
                                        fullWidth
                                        sx={{mt: 2}}
                                        onClick={() => navigate('/inbox')}
                                    >
                                        Tüm Bildirimleri Gör
                                    </Button>
                                </Paper>
                            </motion.div>
                        </Grid>
                    </Grid>

                    {/* Hızlı Eylemler */}
                    <motion.div variants={itemVariants}>
                        <Typography variant="h6" sx={{mt: 4, mb: 2, fontWeight: 600}}>
                            Hızlı Eylemler
                        </Typography>
                        <Grid container spacing={2}>
                            <Grid size={{xs: 6, md: 3}}>
                                <Button
                                    variant="contained"
                                    fullWidth
                                    startIcon={<ScheduleIcon/>}
                                    onClick={() => navigate('/shift-selection')}
                                    sx={{py: 2}}
                                >
                                    Vardiya Seç
                                </Button>
                            </Grid>
                            <Grid size={{xs: 6, md: 3}}>
                                <Button
                                    variant="contained"
                                    fullWidth
                                    startIcon={<GroupIcon/>}
                                    onClick={() => navigate('/group')}
                                    sx={{py: 2}}
                                >
                                    Grubum
                                </Button>
                            </Grid>
                            <Grid size={{xs: 6, md: 3}}>
                                <Button
                                    variant="contained"
                                    fullWidth
                                    startIcon={<BarChartIcon/>}
                                    onClick={() => navigate('/statistics')}
                                    sx={{py: 2}}
                                >
                                    İstatistikler
                                </Button>
                            </Grid>
                            <Grid size={{xs: 6, md: 3}}>
                                <Button
                                    variant="contained"
                                    fullWidth
                                    startIcon={<PaymentIcon/>}
                                    onClick={() => navigate('/monthly-earnings')}
                                    sx={{py: 2}}
                                >
                                    Aylık Kazanç
                                </Button>
                            </Grid>
                            <Grid size={{xs: 6, md: 3}}>
                                <Button
                                    variant="outlined"
                                    fullWidth
                                    startIcon={<PaymentIcon/>}
                                    onClick={() => navigate('/daily-earnings')}
                                    sx={{py: 2}}
                                >
                                    Günlük Kazanç
                                </Button>
                            </Grid>
                            <Grid size={{xs: 6, md: 3}}>
                                <Button
                                    variant="outlined"
                                    fullWidth
                                    startIcon={<InboxIcon/>}
                                    onClick={() => navigate('/inbox')}
                                    sx={{py: 2}}
                                >
                                    Gelen Kutusu
                                </Button>
                            </Grid>
                            <Grid size={{xs: 6, md: 3}}>
                                <Button
                                    variant="outlined"
                                    fullWidth
                                    startIcon={<GetAppIcon/>}
                                    onClick={() => navigate('/export')}
                                    sx={{py: 2}}
                                >
                                    Rapor Dışa Aktar
                                </Button>
                            </Grid>
                            <Grid size={{xs: 6, md: 3}}>
                                <Button
                                    variant="outlined"
                                    fullWidth
                                    startIcon={<SettingsIcon/>}
                                    onClick={() => navigate('/deduction-management')}
                                    sx={{py: 2}}
                                >
                                    Kesinti Yönetimi
                                </Button>
                            </Grid>
                        </Grid>
                    </motion.div>
                </motion.div>
            </Container>

            <Footer/>
        </>
    );
};

export default Dashboard;
