import React, {useState} from "react";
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
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import EuroIcon from "@mui/icons-material/Euro";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import GetAppIcon from "@mui/icons-material/GetApp";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";

const MonthlyEarnings: React.FC = () => {
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [comparisonDialogOpen, setComparisonDialogOpen] = useState(false);

    const months = [
        "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
        "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
    ];

    const currentMonthData = {
        month: months[selectedMonth],
        year: selectedYear,
        totalShifts: 18,
        targetShifts: 20,
        grossEarnings: 67500,
        deductions: {
            tax: 10125,
            socialSecurity: 4050,
            other: 675
        },
        netEarnings: 52650,
        averagePerShift: 3750,
        bonusPayments: 5400,
        overtimeHours: 12,
        weekendShifts: 6,
        nightShifts: 8,
        dayShifts: 4
    };

    const monthlyBreakdown = [
        {
            week: "1. Hafta",
            shifts: 4,
            grossEarning: 15000,
            netEarning: 11700,
            efficiency: 85
        },
        {
            week: "2. Hafta",
            shifts: 5,
            grossEarning: 18750,
            netEarning: 14625,
            efficiency: 92
        },
        {
            week: "3. Hafta",
            shifts: 4,
            grossEarning: 16250,
            netEarning: 12675,
            efficiency: 88
        },
        {
            week: "4. Hafta",
            shifts: 5,
            grossEarning: 17500,
            netEarning: 13650,
            efficiency: 90
        }
    ];

    const shiftTypeBreakdown = [
        {type: "Gündüz Vardiyası", count: 4, percentage: 22, totalEarning: 10000},
        {type: "Gece Vardiyası", count: 8, percentage: 44, totalEarning: 28000},
        {type: "Mesai Vardiyası", count: 2, percentage: 11, totalEarning: 3000},
        {type: "Hafta Sonu", count: 4, percentage: 22, totalEarning: 12000}
    ];

    const previousMonthsComparison = [
        {month: "Haziran 2024", shifts: 16, grossEarning: 59200, netEarning: 46152, change: -12.3},
        {month: "Mayıs 2024", shifts: 19, grossEarning: 70150, netEarning: 54717, change: +3.9},
        {month: "Nisan 2024", shifts: 17, grossEarning: 62750, netEarning: 48945, change: -7.1},
        {month: "Mart 2024", shifts: 20, grossEarning: 74000, netEarning: 57720, change: +9.6},
        {month: "Şubat 2024", shifts: 18, grossEarning: 66500, netEarning: 51870, change: -1.5}
    ];

    const totalDeductions = currentMonthData.deductions.tax +
        currentMonthData.deductions.socialSecurity +
        currentMonthData.deductions.other;

    const deductionRate = (totalDeductions / currentMonthData.grossEarnings) * 100;
    const targetAchievement = (currentMonthData.totalShifts / currentMonthData.targetShifts) * 100;

    const handleExportReport = () => {
        // Mock export functionality
        const reportData = {
            month: currentMonthData.month,
            year: currentMonthData.year,
            summary: currentMonthData,
            weeklyBreakdown: monthlyBreakdown,
            shiftTypes: shiftTypeBreakdown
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
        <>
            <Navbar/>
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
                                {currentMonthData.month} {currentMonthData.year} - Detaylı aylık kazanç analizi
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
                                            ₺{currentMonthData.averagePerShift.toLocaleString()}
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
                                        ₺{currentMonthData.grossEarnings.toLocaleString()}
                                    </Typography>
                                    <Typography variant="body2" sx={{mt: 1, opacity: 0.8}}>
                                        {currentMonthData.totalShifts} vardiya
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
                                        ₺{currentMonthData.netEarnings.toLocaleString()}
                                    </Typography>
                                    <Typography variant="body2" sx={{mt: 1, opacity: 0.8}}>
                                        %{((currentMonthData.netEarnings / currentMonthData.grossEarnings) * 100).toFixed(1)} net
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
                                        ₺{currentMonthData.bonusPayments.toLocaleString()}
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
                                                ₺{currentMonthData.deductions.tax.toLocaleString()}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                %{((currentMonthData.deductions.tax / currentMonthData.grossEarnings) * 100).toFixed(1)}
                                            </Typography>
                                        </Grid>
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="body2" color="text.secondary">
                                                SGK Kesintisi
                                            </Typography>
                                            <Typography variant="h6" sx={{fontWeight: "bold", color: "#f59e0b"}}>
                                                ₺{currentMonthData.deductions.socialSecurity.toLocaleString()}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                %{((currentMonthData.deductions.socialSecurity / currentMonthData.grossEarnings) * 100).toFixed(1)}
                                            </Typography>
                                        </Grid>
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="body2" color="text.secondary">
                                                Diğer Kesintiler
                                            </Typography>
                                            <Typography variant="h6" sx={{fontWeight: "bold", color: "#6b7280"}}>
                                                ₺{currentMonthData.deductions.other.toLocaleString()}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                %{((currentMonthData.deductions.other / currentMonthData.grossEarnings) * 100).toFixed(1)}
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
                                                %{deductionRate.toFixed(1)}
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
                                                {currentMonthData.nightShifts}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                %{((currentMonthData.nightShifts / currentMonthData.totalShifts) * 100).toFixed(1)}
                                            </Typography>
                                        </Grid>
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="body2" color="text.secondary">
                                                Hafta Sonu
                                            </Typography>
                                            <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                                {currentMonthData.weekendShifts}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                %{((currentMonthData.weekendShifts / currentMonthData.totalShifts) * 100).toFixed(1)}
                                            </Typography>
                                        </Grid>
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="body2" color="text.secondary">
                                                Mesai Saatleri
                                            </Typography>
                                            <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                                {currentMonthData.overtimeHours}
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
                                                {currentMonthData.totalShifts}/{currentMonthData.targetShifts}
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
            <Footer/>
        </>
    );
};

export default MonthlyEarnings;
