import React, {useCallback, useEffect, useState} from "react";
import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Container,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Grid,
    IconButton,
    InputAdornment,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from "@mui/material";
import {motion} from "framer-motion";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import EuroIcon from "@mui/icons-material/Euro";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import VisibilityIcon from "@mui/icons-material/Visibility";
import GetAppIcon from "@mui/icons-material/GetApp";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import {useAuth} from "../hooks/useAuth";
import {getDailyCalculationsByUserId} from "../services/payment.service";
import {getShiftById} from "../services/shift.service";

interface ShiftDeductions {
    tax: number;
    socialSecurity: number;
    other: number;
}

interface ProcessedShift {
    id: string;
    date: string;
    shiftType: string;
    startTime: string;
    endTime: string;
    duration: number;
    baseFee: number;
    hourlyFee: number;
    grossEarning: number;
    deductions: ShiftDeductions;
    netEarning: number;
    status: string;
    notes: string;
}

const DailyEarnings: React.FC = () => {
    const {userProfile} = useAuth();
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [detailDialogOpen, setDetailDialogOpen] = useState(false);
    const [selectedShift, setSelectedShift] = useState<ProcessedShift | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [dailyShifts, setDailyShifts] = useState<ProcessedShift[]>([]);
    const [loading, setLoading] = useState(false);

    const loadDailyEarnings = useCallback(async () => {
        if (!userProfile?.id) return;

        try {
            setLoading(true);
            const calculations = await getDailyCalculationsByUserId(userProfile.id);

            const processedShifts = await Promise.all(
                calculations.map(async (calc) => {
                    const shift = await getShiftById(calc.shiftId);
                    if (!shift) return null;

                    const duration = shift.endHour - shift.startHour;
                    const hourlyFee = shift.hourlyRate;
                    const baseFee = shift.baseParticipationFee;
                    const grossEarning = calc.baseAmount;

                    return {
                        id: calc.id,
                        date: calc.date,
                        shiftType: shift.name,
                        startTime: `${shift.startHour.toString().padStart(2, '0')}:00`,
                        endTime: `${shift.endHour.toString().padStart(2, '0')}:00`,
                        duration,
                        baseFee,
                        hourlyFee,
                        grossEarning,
                        deductions: {
                            tax: Math.round(calc.totalDeductions * 0.6), // Vergi tahmini %60
                            socialSecurity: Math.round(calc.totalDeductions * 0.35), // SGK tahmini %35
                            other: Math.round(calc.totalDeductions * 0.05) // Diğer %5
                        },
                        netEarning: calc.netAmount,
                        status: "Tamamlandı",
                        notes: calc.isShared ? "Paylaşımlı vardiya" : "Normal vardiya"
                    } as ProcessedShift;
                })
            );

            setDailyShifts(processedShifts.filter(Boolean) as ProcessedShift[]);
        } catch (error) {
            console.error('Error loading daily earnings:', error);
        } finally {
            setLoading(false);
        }
    }, [userProfile?.id]);

    useEffect(() => {
        loadDailyEarnings();
    }, [loadDailyEarnings]);

    const filteredShifts = dailyShifts.filter(shift =>
        shift.shiftType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        shift.date.includes(searchTerm) ||
        shift.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalGrossEarning = filteredShifts.reduce((sum, shift) => sum + shift.grossEarning, 0);
    const totalNetEarning = filteredShifts.reduce((sum, shift) => sum + shift.netEarning, 0);
    const totalDeductions = totalGrossEarning - totalNetEarning;

    const handleViewDetails = (shift: Shift) => {
        setSelectedShift(shift);
        setDetailDialogOpen(true);
    };

    const getStatusColor = (status: string): "success" | "warning" | "error" | "default" => {
        switch (status) {
            case "Tamamlandı":
                return "success";
            case "Beklemede":
                return "warning";
            case "İptal":
                return "error";
            default:
                return "default";
        }
    };

    const handleExportData = () => {
        // Mock export functionality
        const dataStr = JSON.stringify(filteredShifts, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
        const exportFileDefaultName = `gunluk_kazanclar_${selectedDate}.json`;

        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    };

    return (
        <>
            <Container maxWidth="lg" sx={{py: 4}}>
                <motion.div
                    initial={{opacity: 0, y: 20}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.6}}
                >
                    {/* Header */}
                    <Box sx={{mb: 4}}>
                        <Typography variant="h4" sx={{fontWeight: "bold", mb: 1}}>
                            Günlük Kazançlar
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            Günlük vardiya kazançlarınızı ve kesintilerinizi görüntüleyin
                        </Typography>
                    </Box>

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
                                        ₺{totalGrossEarning.toLocaleString()}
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
                                        ₺{totalNetEarning.toLocaleString()}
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
                                        <AccessTimeIcon sx={{mr: 2}}/>
                                        <Typography variant="h6">
                                            Toplam Vardiya
                                        </Typography>
                                    </Box>
                                    <Typography variant="h4" sx={{fontWeight: "bold"}}>
                                        {filteredShifts.length}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>

                    {/* Filters */}
                    <Card sx={{mb: 3}}>
                        <CardContent>
                            <Grid container spacing={3} alignItems="center">
                                <Grid size={{xs: 12, sm: 6, md: 3}}>
                                    <TextField
                                        fullWidth
                                        label="Tarih Seç"
                                        type="date"
                                        value={selectedDate}
                                        onChange={(e) => setSelectedDate(e.target.value)}
                                        slotProps={{
                                            inputLabel: {shrink: true},
                                            input: {
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <CalendarTodayIcon/>
                                                    </InputAdornment>
                                                )
                                            }
                                        }}
                                    />
                                </Grid>
                                <Grid size={{xs: 12, sm: 6, md: 4}}>
                                    <TextField
                                        fullWidth
                                        placeholder="Vardiya türü, tarih veya durum ara..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        slotProps={{
                                            input: {
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <SearchIcon/>
                                                    </InputAdornment>
                                                )
                                            }
                                        }}
                                    />
                                </Grid>
                                <Grid size={{xs: 12, sm: 6, md: 3}}>
                                    <Button
                                        fullWidth
                                        variant="outlined"
                                        startIcon={<FilterListIcon/>}
                                    >
                                        Filtrele
                                    </Button>
                                </Grid>
                                <Grid size={{xs: 12, sm: 6, md: 2}}>
                                    <Button
                                        fullWidth
                                        variant="contained"
                                        startIcon={<GetAppIcon/>}
                                        onClick={handleExportData}
                                        sx={{
                                            background: "linear-gradient(45deg, #667eea, #764ba2)",
                                            "&:hover": {
                                                background: "linear-gradient(45deg, #5a67d8, #6b46c1)"
                                            }
                                        }}
                                    >
                                        Dışa Aktar
                                    </Button>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>

                    {/* Shifts Table */}
                    <Card>
                        <CardContent>
                            <Typography variant="h6" sx={{fontWeight: "bold", mb: 3}}>
                                Vardiya Listesi
                            </Typography>

                            <TableContainer>
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>Tarih</TableCell>
                                            <TableCell>Vardiya Türü</TableCell>
                                            <TableCell>Saat</TableCell>
                                            <TableCell>Süre</TableCell>
                                            <TableCell>Brüt Kazanç</TableCell>
                                            <TableCell>Kesintiler</TableCell>
                                            <TableCell>Net Kazanç</TableCell>
                                            <TableCell>Durum</TableCell>
                                            <TableCell>İşlemler</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {filteredShifts.map((shift) => (
                                            <TableRow key={shift.id}>
                                                <TableCell>
                                                    {new Date(shift.date).toLocaleDateString('tr-TR')}
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="body2" sx={{fontWeight: "medium"}}>
                                                        {shift.shiftType}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell>
                                                    {shift.startTime} - {shift.endTime}
                                                </TableCell>
                                                <TableCell>
                                                    {shift.duration} saat
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="body2"
                                                                sx={{fontWeight: "bold", color: "#10b981"}}>
                                                        ₺{shift.grossEarning.toLocaleString()}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="body2"
                                                                sx={{fontWeight: "bold", color: "#ef4444"}}>
                                                        ₺{(shift.grossEarning - shift.netEarning).toLocaleString()}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="body2"
                                                                sx={{fontWeight: "bold", color: "#667eea"}}>
                                                        ₺{shift.netEarning.toLocaleString()}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell>
                                                    <Chip
                                                        label={shift.status}
                                                        color={getStatusColor(shift.status)}
                                                        size="small"
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    <IconButton
                                                        onClick={() => handleViewDetails(shift)}
                                                        color="primary"
                                                        size="small"
                                                    >
                                                        <VisibilityIcon/>
                                                    </IconButton>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>

                            {filteredShifts.length === 0 && (
                                <Box sx={{textAlign: "center", py: 4}}>
                                    <Typography variant="body1" color="text.secondary">
                                        Seçilen kriterlere uygun vardiya bulunamadı.
                                    </Typography>
                                </Box>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Detail Dialog */}
                <Dialog open={detailDialogOpen} onClose={() => setDetailDialogOpen(false)} maxWidth="md" fullWidth>
                    <DialogTitle>Vardiya Detayları</DialogTitle>
                    <DialogContent>
                        {selectedShift && (
                            <Box>
                                <Grid container spacing={3}>
                                    <Grid size={{xs: 12, md: 6}}>
                                        <Typography variant="h6" sx={{mb: 2}}>
                                            Genel Bilgiler
                                        </Typography>
                                        <Typography variant="body1" sx={{mb: 1}}>
                                            <strong>Tarih:</strong> {new Date(selectedShift.date).toLocaleDateString('tr-TR')}
                                        </Typography>
                                        <Typography variant="body1" sx={{mb: 1}}>
                                            <strong>Vardiya Türü:</strong> {selectedShift.shiftType}
                                        </Typography>
                                        <Typography variant="body1" sx={{mb: 1}}>
                                            <strong>Saat:</strong> {selectedShift.startTime} - {selectedShift.endTime}
                                        </Typography>
                                        <Typography variant="body1" sx={{mb: 1}}>
                                            <strong>Süre:</strong> {selectedShift.duration} saat
                                        </Typography>
                                        <Typography variant="body1" sx={{mb: 1}}>
                                            <strong>Durum:</strong> {selectedShift.status}
                                        </Typography>
                                        <Typography variant="body1" sx={{mb: 1}}>
                                            <strong>Notlar:</strong> {selectedShift.notes}
                                        </Typography>
                                    </Grid>

                                    <Grid size={{xs: 12, md: 6}}>
                                        <Typography variant="h6" sx={{mb: 2}}>
                                            Ödeme Detayları
                                        </Typography>
                                        <Typography variant="body1" sx={{mb: 1}}>
                                            <strong>Sabit Ücret:</strong> ₺{selectedShift.baseFee.toLocaleString()}
                                        </Typography>
                                        <Typography variant="body1" sx={{mb: 1}}>
                                            <strong>Saatlik
                                                Ücret:</strong> ₺{selectedShift.hourlyFee.toLocaleString()} x {selectedShift.duration} saat
                                        </Typography>
                                        <Typography variant="body1" sx={{mb: 1}}>
                                            <strong>Brüt Kazanç:</strong> ₺{selectedShift.grossEarning.toLocaleString()}
                                        </Typography>
                                        <Divider sx={{my: 2}}/>
                                        <Typography variant="body1" sx={{mb: 1}}>
                                            <strong>Vergi:</strong> ₺{selectedShift.deductions.tax.toLocaleString()}
                                        </Typography>
                                        <Typography variant="body1" sx={{mb: 1}}>
                                            <strong>SGK:</strong> ₺{selectedShift.deductions.socialSecurity.toLocaleString()}
                                        </Typography>
                                        <Typography variant="body1" sx={{mb: 1}}>
                                            <strong>Diğer:</strong> ₺{selectedShift.deductions.other.toLocaleString()}
                                        </Typography>
                                        <Divider sx={{my: 2}}/>
                                        <Typography variant="body1" sx={{fontWeight: "bold", fontSize: "1.1rem"}}>
                                            <strong>Net Kazanç:</strong> ₺{selectedShift.netEarning.toLocaleString()}
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </Box>
                        )}
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setDetailDialogOpen(false)}>
                            Kapat
                        </Button>
                    </DialogActions>
                </Dialog>
            </Container>
        </>
    );
};

export default DailyEarnings;
