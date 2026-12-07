import React, {useCallback, useEffect, useState} from "react";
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
import GroupIcon from "@mui/icons-material/Group";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ScheduleIcon from "@mui/icons-material/Schedule";
import SettingsIcon from "@mui/icons-material/Settings";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingIcon from "@mui/icons-material/Pending";
import PaymentIcon from "@mui/icons-material/Payment";
import InboxIcon from "@mui/icons-material/Inbox";
import BarChartIcon from "@mui/icons-material/BarChart";
import GetAppIcon from "@mui/icons-material/GetApp";
import {useAuth} from "../hooks/useAuth";
import {getUsersByGroupId} from "../services/user.service";
import {getShiftAssignmentsByUserId, getShiftById} from "../services/shift.service";
import type {Notification} from "../services/payment.service";
import {getCurrentMonthStats, getNotificationsByUserId} from "../services/payment.service";
import type {User} from "../types/user";
import "./Dashboard.css";

/**
 * Modern Dashboard componenti - Doktor ana ekranı
 * Sermaye takibi, vardiya bilgileri ve grup yönetimi
 */
const Dashboard: React.FC = () => {
    const {user, userProfile} = useAuth();
    const [isVisible, setIsVisible] = useState(false);
    const [groupMembers, setGroupMembers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [recentShifts, setRecentShifts] = useState<Array<{
        date: string;
        type: string;
        hours: string;
        status: string;
        earnings: number;
    }>>([]);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [monthlyStats, setMonthlyStats] = useState({
        totalEarnings: null as number | null,
        shiftsWorked: null as number | null,
        targetShifts: null as number | null,
        pendingPayments: null as number | null,
        groupMemberCount: 0
    });
    const navigate = useNavigate();

    const loadGroupMembers = useCallback(async () => {
        if (!userProfile?.groupId || userProfile.groupId === -1) return;

        try {
            setLoading(true);
            const members = await getUsersByGroupId(userProfile.groupId);
            setGroupMembers(members);
        } catch (error) {
            console.error("Error loading group members:", error);
        } finally {
            setLoading(false);
        }
    }, [userProfile?.groupId]);

    const loadRecentShifts = useCallback(async () => {
        if (!userProfile?.id) return;

        try {
            const assignments = await getShiftAssignmentsByUserId(userProfile.id);
            const shiftsWithDetails = await Promise.all(
                assignments.map(async (assignment) => {
                    const shift = await getShiftById(assignment.shiftId);
                    if (!shift) return null;

                    return {
                        date: new Date(assignment.date).toLocaleDateString('tr-TR', {
                            day: 'numeric',
                            month: 'long'
                        }),
                        type: shift.name,
                        hours: `${shift.startHour.toString().padStart(2, '0')}:00-${shift.endHour.toString().padStart(2, '0')}:00`,
                        status: assignment.isCompleted ? 'Tamamlandı' : 'Beklemede',
                        earnings: shift.baseParticipationFee + (shift.hourlyRate * (shift.endHour - shift.startHour))
                    };
                })
            );

            setRecentShifts(shiftsWithDetails.filter(Boolean) as typeof recentShifts);
        } catch (error) {
            console.error("Error loading recent shifts:", error);
        }
    }, [userProfile?.id]);

    const loadNotifications = useCallback(async () => {
        if (!userProfile?.id) return;

        try {
            const userNotifications = await getNotificationsByUserId(userProfile.id);
            setNotifications(userNotifications);
        } catch (error) {
            console.error("Error loading notifications:", error);
        }
    }, [userProfile?.id]);

    const loadMonthlyStats = useCallback(async () => {
        if (!userProfile?.id || !userProfile?.groupId) return;

        try {
            const stats = await getCurrentMonthStats(userProfile.id, userProfile.groupId);
            setMonthlyStats(prev => ({
                ...prev,
                ...stats
            }));
        } catch (error) {
            console.error("Error loading monthly stats:", error);
        }
    }, [userProfile?.id, userProfile?.groupId]);

    useEffect(() => {
        setIsVisible(true);
        if (userProfile?.groupId && userProfile.groupId !== -1) {
            loadGroupMembers();
        }
    }, [loadGroupMembers]);

    useEffect(() => {
        if (userProfile?.id) {
            loadRecentShifts();
            loadNotifications();
        }
    }, [loadRecentShifts, loadNotifications]);

    useEffect(() => {
        if (userProfile?.id && userProfile?.groupId) {
            loadMonthlyStats();
        }
    }, [loadMonthlyStats]);

    // Group member count'u ayrı bir useEffect'te güncelle
    useEffect(() => {
        setMonthlyStats(prev => ({
            ...prev,
            groupMemberCount: groupMembers.length
        }));
    }, [groupMembers.length]);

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

    // Data states and computed values
    const isDataLoading = loading || !userProfile;
    const hasGroupMembership = userProfile?.groupId && userProfile.groupId !== -1;
    const isGroupDataAvailable = hasGroupMembership && groupMembers.length > 0;

    const currentUser = {
        name: userProfile?.fullName || user?.displayName || user?.email?.split('@')[0] || "Kullanıcı",
        title: userProfile?.title || "Unvan",
        branch: userProfile?.department || "Bölüm",
        hospital: userProfile?.hospital || "Kurum",
        emailVerified: userProfile?.emailVerified || false
    };

    // Loading state check
    if (!user) {
        return (
            <Container maxWidth="lg" sx={{py: 4, textAlign: 'center'}}>
                <Typography>Lütfen giriş yapın...</Typography>
            </Container>
        );
    }

    // Show loading state while user profile is being fetched
    if (isDataLoading) {
        return (
            <Container maxWidth="lg" sx={{py: 4, textAlign: 'center'}}>
                <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2}}>
                    <LinearProgress sx={{width: '100%', maxWidth: 400}}/>
                    <Typography>Profil bilgileri yükleniyor...</Typography>
                </Box>
            </Container>
        );
    }

    return (
        <>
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
                                        {userProfile?.groupId && userProfile.groupId !== -1 && (
                                            <Chip
                                                icon={<GroupIcon/>}
                                                label={`${groupMembers.length} üyeli grup`}
                                                sx={{background: 'rgba(255, 193, 7, 0.2)', color: 'white'}}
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
                        <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3}}>
                            <Typography variant="h5" sx={{fontWeight: 600}}>
                                Temmuz 2025 Özeti
                            </Typography>
                            {loading && (
                                <Typography variant="body2" color="text.secondary">
                                    Grup verileri yükleniyor...
                                </Typography>
                            )}
                        </Box>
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
                                                    ₺{monthlyStats.totalEarnings ? monthlyStats.totalEarnings.toLocaleString() : "-"}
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
                                                    {monthlyStats.shiftsWorked || "-"}/{monthlyStats.targetShifts || "-"}
                                                </Typography>
                                                <Typography variant="body2" sx={{opacity: 0.9}}>
                                                    Vardiya Sayısı
                                                </Typography>
                                                {monthlyStats.shiftsWorked && monthlyStats.targetShifts ? (
                                                    <LinearProgress
                                                        variant="determinate"
                                                        value={(monthlyStats.shiftsWorked / monthlyStats.targetShifts) * 100}
                                                        sx={{mt: 1, backgroundColor: 'rgba(255,255,255,0.3)'}}
                                                    />
                                                ) : (
                                                    <Box sx={{
                                                        mt: 1,
                                                        height: 4,
                                                        backgroundColor: 'rgba(255,255,255,0.3)',
                                                        borderRadius: 1
                                                    }}/>
                                                )}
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
                                                    {loading ? "..." : monthlyStats.groupMemberCount}
                                                </Typography>
                                                <Typography variant="body2" sx={{opacity: 0.8}}>
                                                    Grup Üyesi
                                                </Typography>
                                                {groupMembers.length > 0 && (
                                                    <Typography variant="caption" sx={{display: 'block', mt: 0.5}}>
                                                        {groupMembers.map(m => m.fullName.split(' ')[0]).slice(0, 3).join(', ')}
                                                        {groupMembers.length > 3 && ` +${groupMembers.length - 3}`}
                                                    </Typography>
                                                )}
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
                                                    ₺{monthlyStats.pendingPayments ? monthlyStats.pendingPayments.toLocaleString() : "-"}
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
                                                    {notification.type === 'announcement' && <InboxIcon color="info"/>}
                                                </ListItemIcon>
                                                <ListItemText>
                                                    <Typography variant="body2" sx={{fontSize: '0.9rem'}}>
                                                        {notification.message}
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary"
                                                                sx={{fontSize: '0.8rem'}}>
                                                        {new Date(notification.createdAt).toLocaleDateString('tr-TR', {
                                                            day: 'numeric',
                                                            month: 'short',
                                                            hour: '2-digit',
                                                            minute: '2-digit'
                                                        })}
                                                    </Typography>
                                                </ListItemText>
                                            </ListItem>
                                        ))}
                                        {notifications.length === 0 && (
                                            <Typography variant="body2" color="text.secondary"
                                                        sx={{textAlign: 'center', py: 2}}>
                                                Henüz bildirim bulunmuyor
                                            </Typography>
                                        )}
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

                    {/* Grup Üyeleri Section - if groupMembers exist */}
                    {groupMembers.length > 0 && (
                        <motion.div variants={itemVariants}>
                            <Typography variant="h6" sx={{mt: 4, mb: 2, fontWeight: 600}}>
                                Grup Üyeleri
                            </Typography>
                            <Paper sx={{p: 3}}>
                                <Grid container spacing={2}>
                                    {groupMembers.slice(0, 6).map((member) => (
                                        <Grid size={{xs: 6, md: 4, lg: 2}} key={member.id}>
                                            <Box sx={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                p: 2,
                                                border: '1px solid #f0f0f0',
                                                borderRadius: 2,
                                                '&:hover': {backgroundColor: '#f9f9f9'}
                                            }}>
                                                <Avatar sx={{mb: 1, bgcolor: 'primary.main'}}>
                                                    {member.fullName.split(' ').map(n => n[0]).join('')}
                                                </Avatar>
                                                <Typography variant="body2" sx={{textAlign: 'center', fontWeight: 500}}>
                                                    {member.fullName.split(' ')[0]}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {member.title}
                                                </Typography>
                                            </Box>
                                        </Grid>
                                    ))}
                                </Grid>
                                {groupMembers.length > 6 && (
                                    <Box sx={{textAlign: 'center', mt: 2}}>
                                        <Button
                                            variant="outlined"
                                            onClick={() => navigate('/group')}
                                        >
                                            Tüm Üyeleri Görüntüle ({groupMembers.length})
                                        </Button>
                                    </Box>
                                )}
                            </Paper>
                        </motion.div>
                    )}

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
        </>
    );
};

export default Dashboard;
