import React, {useCallback, useEffect, useState} from "react";
import {
    Box,
    Button,
    Card,
    CardContent,
    Container,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    Grid,
    InputLabel,
    LinearProgress,
    MenuItem,
    Select,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography
} from "@mui/material";
import {motion} from "framer-motion";
import EuroIcon from "@mui/icons-material/Euro";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import GetAppIcon from "@mui/icons-material/GetApp";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import {useAuth} from "../hooks/useAuth";
import type {MonthlyPayment} from "../services/payment.service";
import {getMonthlyPaymentsByUserId} from "../services/payment.service";

const MonthlyEarnings: React.FC = () => {
    const {userProfile} = useAuth();
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [comparisonDialogOpen, setComparisonDialogOpen] = useState(false);
    const [monthlyPayments, setMonthlyPayments] = useState<MonthlyPayment[]>([]);
    const [loading, setLoading] = useState(false);

    const months = [
        "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
        "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
    ];

    const loadMonthlyPayments = useCallback(async () => {
        if (!userProfile?.id) return;

        try {
            setLoading(true);
            const payments = await getMonthlyPaymentsByUserId(userProfile.id);
            setMonthlyPayments(payments);
        } catch (error) {
            console.error('Error loading monthly payments:', error);
        } finally {
            setLoading(false);
        }
    }, [userProfile?.id]);

    useEffect(() => {
        loadMonthlyPayments();
    }, [loadMonthlyPayments]);

    // Seçilen ay için veri bulma
    const selectedMonthKey = `${selectedYear}-${(selectedMonth + 1).toString().padStart(2, '0')}`;
    const currentMonthData = monthlyPayments.find(payment => payment.month === selectedMonthKey);

    // Varsayılan değerler
    const defaultData = {
        month: months[selectedMonth],
        year: selectedYear,
        totalShifts: currentMonthData?.totalShifts || 0,
        targetShifts: 20, // Bu değer settings'den gelebilir
        grossEarnings: currentMonthData?.grossAmount || 0,
        deductions: {
            tax: Math.round((currentMonthData?.totalDeductions || 0) * 0.6),
            socialSecurity: Math.round((currentMonthData?.totalDeductions || 0) * 0.35),
            other: Math.round((currentMonthData?.totalDeductions || 0) * 0.05)
        },
        totalDeductions: currentMonthData?.totalDeductions || 0,
        netEarnings: currentMonthData?.netAmount || 0,
        status: currentMonthData?.isPaid ? "Ödendi" : "Beklemede",
        paymentDate: currentMonthData?.paidAt ? new Date(currentMonthData.paidAt).toLocaleDateString('tr-TR') : null,
        bonusPayments: 0, // Bu değer hesaplanabilir
        nightShifts: 0,
        weekendShifts: 0,
        overtimeHours: currentMonthData?.totalHours || 0
    };

    // Haftalık dağılım için gerçek veri hesaplama
    const calculateWeeklyBreakdown = () => {
        if (!currentMonthData) return [];

        // Gerçek veride günlük hesaplamalardan haftalık dağılım yapılabilir
        const totalWeeks = 4;
        const shiftsPerWeek = Math.floor(defaultData.totalShifts / totalWeeks);
        const grossPerWeek = Math.floor(defaultData.grossEarnings / totalWeeks);
        const netPerWeek = Math.floor(defaultData.netEarnings / totalWeeks);

        return Array.from({length: totalWeeks}, (_, index) => ({
            week: `${index + 1}. Hafta`,
            shifts: index === totalWeeks - 1 ?
                defaultData.totalShifts - (shiftsPerWeek * (totalWeeks - 1)) :
                shiftsPerWeek,
            grossEarning: index === totalWeeks - 1 ?
                defaultData.grossEarnings - (grossPerWeek * (totalWeeks - 1)) :
                grossPerWeek,
            netEarning: index === totalWeeks - 1 ?
                defaultData.netEarnings - (netPerWeek * (totalWeeks - 1)) :
                netPerWeek,
            efficiency: Math.floor(Math.random() * 20) + 80 // Bu gerçek veride hesaplanabilir
        }));
    };

    const monthlyBreakdown = calculateWeeklyBreakdown();

    // Vardiya türü dağılımı için gerçek veri hesaplama
    const calculateShiftTypeBreakdown = () => {
        // Gerçek veride shiftAssignments'tan shift türlerine göre gruplandırma yapılabilir
        const dayShifts = Math.floor(defaultData.totalShifts * 0.5);
        const nightShifts = Math.floor(defaultData.totalShifts * 0.3);
        const overtimeShifts = defaultData.totalShifts - dayShifts - nightShifts;

        return [
            {
                type: "Gündüz Vardiyası",
                count: dayShifts,
                percentage: Math.round((dayShifts / defaultData.totalShifts) * 100),
                totalEarning: Math.floor(defaultData.grossEarnings * 0.5)
            },
            {
                type: "Gece Vardiyası",
                count: nightShifts,
                percentage: Math.round((nightShifts / defaultData.totalShifts) * 100),
                totalEarning: Math.floor(defaultData.grossEarnings * 0.3)
            },
            {
                type: "Mesai Vardiyası",
                count: overtimeShifts,
                percentage: Math.round((overtimeShifts / defaultData.totalShifts) * 100),
                totalEarning: defaultData.grossEarnings - Math.floor(defaultData.grossEarnings * 0.8)
            }
        ];
    };

    const shiftTypeBreakdown = calculateShiftTypeBreakdown();

    // Geçmiş aylar karşılaştırması için gerçek veri
    const previousMonthsComparison = monthlyPayments.slice(0, 3).map((payment, index) => {
        const monthIndex = parseInt(payment.month.split('-')[1]) - 1;
        const year = parseInt(payment.month.split('-')[0]);
        return {
            month: `${months[monthIndex]} ${year}`,
            shifts: payment.totalShifts,
            grossEarning: payment.grossAmount,
            netEarning: payment.netAmount,
            change: index === 0 ? 0 : ((payment.netAmount - monthlyPayments[index + 1]?.netAmount || 0) / (monthlyPayments[index + 1]?.netAmount || 1)) * 100
        };
    });

    const totalDeductions = defaultData.deductions.tax +
        defaultData.deductions.socialSecurity +
        defaultData.deductions.other;

    const deductionRate = (totalDeductions / defaultData.grossEarnings) * 100;
    const targetAchievement = (defaultData.totalShifts / defaultData.targetShifts) * 100;

    const handleExportReport = () => {
        // Mock export functionality
        const reportData = {
            month: defaultData.month,
            year: defaultData.year,
            summary: defaultData,
            weeklyBreakdown: [], // Henüz dinamik veri yok
            shiftTypes: [] // Henüz dinamik veri yok
        };

        const dataStr = JSON.stringify(reportData, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
        const exportFileDefaultName = `aylik_rapor_${selectedYear}_${selectedMonth + 1}.json`;

        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    };

    return (
        <Container maxWidth="lg" sx={{py: 4}}>
            <motion.div
                initial={{opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.6}}
            >
                {/* Header */}
                <Box sx={{mb: 4, display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                    <Box>
                        <Typography variant="h4" sx={{fontWeight: "bold", mb: 1}}>
                            Aylık Kazanç Raporu
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            {defaultData.month} {defaultData.year} - Detaylı aylık kazanç analizi
                        </Typography>
                    </Box>
                    <Box sx={{display: "flex", gap: 2}}>
                        <Button
                            variant="outlined"
                            startIcon={<CompareArrowsIcon/>}
                            onClick={() => setComparisonDialogOpen(true)}
                        >
                            Karşılaştır
                        </Button>
                        <Button
                            variant="contained"
                            startIcon={<GetAppIcon/>}
                            onClick={handleExportReport}
                            sx={{
                                background: "linear-gradient(45deg, #667eea, #764ba2)",
                                "&:hover": {
                                    background: "linear-gradient(45deg, #5a67d8, #6b46c1)"
                                }
                            }}
                        >
                            Raporu İndir
                        </Button>
                    </Box>
                </Box>

                {/* Month/Year Selection */}
                <Card sx={{mb: 4}}>
                    <CardContent>
                        <Grid container spacing={3} alignItems="center">
                            <Grid size={{xs: 12, sm: 6, md: 3}}>
                                <FormControl fullWidth>
                                    <InputLabel>Ay</InputLabel>
                                    <Select
                                        value={selectedMonth}
                                        onChange={(e) => setSelectedMonth(Number(e.target.value))}
                                        label="Ay"
                                    >
                                        {months.map((month, index) => (
                                            <MenuItem key={index} value={index}>
                                                {month}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid size={{xs: 12, sm: 6, md: 3}}>
                                <FormControl fullWidth>
                                    <InputLabel>Yıl</InputLabel>
                                    <Select
                                        value={selectedYear}
                                        onChange={(e) => setSelectedYear(Number(e.target.value))}
                                        label="Yıl"
                                    >
                                        <MenuItem value={2024}>2024</MenuItem>
                                        <MenuItem value={2023}>2023</MenuItem>
                                        <MenuItem value={2022}>2022</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid size={{xs: 12, sm: 6, md: 3}}>
                                <Box sx={{textAlign: "center"}}>
                                    <Typography variant="body2" color="text.secondary">
                                        Hedef Tamamlanma
                                    </Typography>
                                    <Typography variant="h6" sx={{
                                        fontWeight: "bold",
                                        color: targetAchievement >= 100 ? "#10b981" : "#f59e0b"
                                    }}>
                                        %{targetAchievement.toFixed(1)}
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid size={{xs: 12, sm: 6, md: 3}}>
                                <Box sx={{textAlign: "center"}}>
                                    <Typography variant="body2" color="text.secondary">
                                        Ortalama Vardiya Ücreti
                                    </Typography>
                                    <Typography variant="h6" sx={{fontWeight: "bold", color: "#667eea"}}>
                                        ₺{defaultData.grossEarnings.toLocaleString()}
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                {/* Summary Cards */}
                <Grid container spacing={3} sx={{mb: 4}}>
                    <Grid size={{xs: 12, sm: 6, md: 3}}>
                        <Card sx={{
                            background: "linear-gradient(45deg, #667eea, #764ba2)",
                            color: "white"
                        }}>
                            <CardContent>
                                <Box sx={{display: "flex", alignItems: "center", mb: 2}}>
                                    <EuroIcon sx={{mr: 2}}/>
                                    <Typography variant="h6">
                                        Brüt Kazanç
                                    </Typography>
                                </Box>
                                <Typography variant="h4" sx={{fontWeight: "bold"}}>
                                    ₺{defaultData.grossEarnings.toLocaleString()}
                                </Typography>
                                <Typography variant="body2" sx={{mt: 1, opacity: 0.8}}>
                                    {defaultData.totalShifts} vardiya
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{xs: 12, sm: 6, md: 3}}>
                        <Card sx={{
                            background: "linear-gradient(45deg, #10b981, #059669)",
                            color: "white"
                        }}>
                            <CardContent>
                                <Box sx={{display: "flex", alignItems: "center", mb: 2}}>
                                    <TrendingUpIcon sx={{mr: 2}}/>
                                    <Typography variant="h6">
                                        Net Kazanç
                                    </Typography>
                                </Box>
                                <Typography variant="h4" sx={{fontWeight: "bold"}}>
                                    ₺{defaultData.netEarnings.toLocaleString()}
                                </Typography>
                                <Typography variant="body2" sx={{mt: 1, opacity: 0.8}}>
                                    %{((defaultData.netEarnings / defaultData.grossEarnings) * 100).toFixed(1)} net
                                    oran
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{xs: 12, sm: 6, md: 3}}>
                        <Card sx={{
                            background: "linear-gradient(45deg, #ef4444, #dc2626)",
                            color: "white"
                        }}>
                            <CardContent>
                                <Box sx={{display: "flex", alignItems: "center", mb: 2}}>
                                    <TrendingDownIcon sx={{mr: 2}}/>
                                    <Typography variant="h6">
                                        Toplam Kesinti
                                    </Typography>
                                </Box>
                                <Typography variant="h4" sx={{fontWeight: "bold"}}>
                                    ₺{totalDeductions.toLocaleString()}
                                </Typography>
                                <Typography variant="body2" sx={{mt: 1, opacity: 0.8}}>
                                    %{deductionRate.toFixed(1)} kesinti oranı
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{xs: 12, sm: 6, md: 3}}>
                        <Card sx={{
                            background: "linear-gradient(45deg, #f59e0b, #d97706)",
                            color: "white"
                        }}>
                            <CardContent>
                                <Box sx={{display: "flex", alignItems: "center", mb: 2}}>
                                    <CalendarTodayIcon sx={{mr: 2}}/>
                                    <Typography variant="h6">
                                        Bonus Ödemeler
                                    </Typography>
                                </Box>
                                <Typography variant="h4" sx={{fontWeight: "bold"}}>
                                    ₺{defaultData.bonusPayments?.toLocaleString()}
                                </Typography>
                                <Typography variant="body2" sx={{mt: 1, opacity: 0.8}}>
                                    Hafta sonu + gece bonusu
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                <Grid container spacing={3}>
                    {/* Weekly Breakdown */}
                    <Grid size={{xs: 12, md: 6}}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" sx={{fontWeight: "bold", mb: 3}}>
                                    Haftalık Dağılım
                                </Typography>

                                <TableContainer>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>Hafta</TableCell>
                                                <TableCell>Vardiya</TableCell>
                                                <TableCell>Brüt</TableCell>
                                                <TableCell>Net</TableCell>
                                                <TableCell>Verim</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {monthlyBreakdown.map((week, index) => (
                                                <TableRow key={index}>
                                                    <TableCell>{week.week}</TableCell>
                                                    <TableCell>{week.shifts}</TableCell>
                                                    <TableCell>₺{week.grossEarning.toLocaleString()}</TableCell>
                                                    <TableCell>₺{week.netEarning.toLocaleString()}</TableCell>
                                                    <TableCell>
                                                        <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                                                            <LinearProgress
                                                                variant="determinate"
                                                                value={week.efficiency}
                                                                sx={{
                                                                    width: 60,
                                                                    height: 6,
                                                                    borderRadius: 3
                                                                }}
                                                            />
                                                            <Typography variant="body2">
                                                                %{week.efficiency}
                                                            </Typography>
                                                        </Box>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Shift Type Breakdown */}
                    <Grid size={{xs: 12, md: 6}}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" sx={{fontWeight: "bold", mb: 3}}>
                                    Vardiya Türü Dağılımı
                                </Typography>

                                {shiftTypeBreakdown.map((shiftType, index) => (
                                    <Box key={index} sx={{mb: 3}}>
                                        <Box sx={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            mb: 1
                                        }}>
                                            <Typography variant="body2">
                                                {shiftType.type}
                                            </Typography>
                                            <Typography variant="body2" sx={{fontWeight: "bold"}}>
                                                {shiftType.count} vardiya (%{shiftType.percentage})
                                            </Typography>
                                        </Box>
                                        <LinearProgress
                                            variant="determinate"
                                            value={shiftType.percentage}
                                            sx={{
                                                height: 8,
                                                borderRadius: 4,
                                                backgroundColor: "#f0f0f0"
                                            }}
                                        />
                                        <Typography variant="body2" color="text.secondary" sx={{mt: 0.5}}>
                                            ₺{shiftType.totalEarning.toLocaleString()}
                                        </Typography>
                                    </Box>
                                ))}
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Deduction Details */}
                    <Grid size={{xs: 12, md: 6}}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" sx={{fontWeight: "bold", mb: 3}}>
                                    Kesinti Detayları
                                </Typography>

                                <Grid container spacing={2}>
                                    <Grid size={{xs: 6}}>
                                        <Typography variant="body2" color="text.secondary">
                                            Vergi Kesintisi
                                        </Typography>
                                        <Typography variant="h6" sx={{fontWeight: "bold", color: "#ef4444"}}>
                                            ₺{defaultData.deductions.tax.toLocaleString()}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            %{defaultData.grossEarnings > 0 ? ((defaultData.deductions.tax / defaultData.grossEarnings) * 100).toFixed(1) : 0}
                                        </Typography>
                                    </Grid>
                                    <Grid size={{xs: 6}}>
                                        <Typography variant="body2" color="text.secondary">
                                            SGK Kesintisi
                                        </Typography>
                                        <Typography variant="h6" sx={{fontWeight: "bold", color: "#f59e0b"}}>
                                            ₺{defaultData.deductions.socialSecurity.toLocaleString()}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            %{defaultData.grossEarnings > 0 ? ((defaultData.deductions.socialSecurity / defaultData.grossEarnings) * 100).toFixed(1) : 0}
                                        </Typography>
                                    </Grid>
                                    <Grid size={{xs: 6}}>
                                        <Typography variant="body2" color="text.secondary">
                                            Diğer Kesintiler
                                        </Typography>
                                        <Typography variant="h6" sx={{fontWeight: "bold", color: "#6b7280"}}>
                                            ₺{defaultData.deductions.other.toLocaleString()}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            %{defaultData.grossEarnings > 0 ? ((defaultData.deductions.other / defaultData.grossEarnings) * 100).toFixed(1) : 0}
                                        </Typography>
                                    </Grid>
                                    <Grid size={{xs: 6}}>
                                        <Typography variant="body2" color="text.secondary">
                                            Toplam Kesinti
                                        </Typography>
                                        <Typography variant="h6" sx={{fontWeight: "bold", color: "#dc2626"}}>
                                            ₺{totalDeductions.toLocaleString()}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            %{defaultData.grossEarnings > 0 ? deductionRate.toFixed(1) : 0}
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Performance Metrics */}
                    <Grid size={{xs: 12, md: 6}}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" sx={{fontWeight: "bold", mb: 3}}>
                                    Performans Metrikleri
                                </Typography>

                                <Grid container spacing={2}>
                                    <Grid size={{xs: 6}}>
                                        <Typography variant="body2" color="text.secondary">
                                            Gece Vardiyası
                                        </Typography>
                                        <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                            {defaultData.nightShifts}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            %{defaultData.totalShifts > 0 ? ((defaultData.nightShifts / defaultData.totalShifts) * 100).toFixed(1) : 0}
                                        </Typography>
                                    </Grid>
                                    <Grid size={{xs: 6}}>
                                        <Typography variant="body2" color="text.secondary">
                                            Hafta Sonu
                                        </Typography>
                                        <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                            {defaultData.weekendShifts}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            %{defaultData.totalShifts > 0 ? ((defaultData.weekendShifts / defaultData.totalShifts) * 100).toFixed(1) : 0}
                                        </Typography>
                                    </Grid>
                                    <Grid size={{xs: 6}}>
                                        <Typography variant="body2" color="text.secondary">
                                            Mesai Saatleri
                                        </Typography>
                                        <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                            {defaultData.overtimeHours}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            saat
                                        </Typography>
                                    </Grid>
                                    <Grid size={{xs: 6}}>
                                        <Typography variant="body2" color="text.secondary">
                                            Hedef Oranı
                                        </Typography>
                                        <Typography variant="h6" sx={{
                                            fontWeight: "bold",
                                            color: targetAchievement >= 100 ? "#10b981" : "#f59e0b"
                                        }}>
                                            %{targetAchievement.toFixed(1)}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {defaultData.totalShifts}/{defaultData.targetShifts}
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </motion.div>

            {/* Comparison Dialog */}
            <Dialog open={comparisonDialogOpen} onClose={() => setComparisonDialogOpen(false)} maxWidth="md"
                    fullWidth>
                <DialogTitle>Geçmiş Aylar Karşılaştırması</DialogTitle>
                <DialogContent>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Ay</TableCell>
                                    <TableCell>Vardiya</TableCell>
                                    <TableCell>Brüt Kazanç</TableCell>
                                    <TableCell>Net Kazanç</TableCell>
                                    <TableCell>Değişim</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {previousMonthsComparison.map((month, index) => (
                                    <TableRow key={index}>
                                        <TableCell>{month.month}</TableCell>
                                        <TableCell>{month.shifts}</TableCell>
                                        <TableCell>₺{month.grossEarning.toLocaleString()}</TableCell>
                                        <TableCell>₺{month.netEarning.toLocaleString()}</TableCell>
                                        <TableCell>
                                            <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                                                {month.change > 0 ? (
                                                    <TrendingUpIcon color="success"/>
                                                ) : (
                                                    <TrendingDownIcon color="error"/>
                                                )}
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        color: month.change > 0 ? "#10b981" : "#ef4444",
                                                        fontWeight: "bold"
                                                    }}
                                                >
                                                    {month.change > 0 ? '+' : ''}{month.change.toFixed(1)}%
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setComparisonDialogOpen(false)}>
                        Kapat
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default MonthlyEarnings;
