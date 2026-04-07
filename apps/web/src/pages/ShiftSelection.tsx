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
    MenuItem,
    Select,
    TextField,
    Typography
} from "@mui/material";
import {motion} from "framer-motion";
import type {SelectChangeEvent} from "@mui/material/Select";
import {useAuth} from "../hooks/useAuth";
import {addDoc, collection, getDocs, query, where} from 'firebase/firestore';
import {db} from '../firebase/firebase';

interface Shift {
    id: number;
    date: string;
    type: string;
    startTime: string;
    endTime: string;
    duration: number;
    fee: number;
    isBooked: boolean;
    doctorName?: string;
    notes?: string;
    groupId: number;
}

const ShiftSelection: React.FC = () => {
    const {userProfile} = useAuth();
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [filterType, setFilterType] = useState("all");
    const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
    const [selectedShift, setSelectedShift] = useState<Shift | null>(null);
    const [bookingNotes, setBookingNotes] = useState("");
    const [shifts, setShifts] = useState<Shift[]>([]);
    const [loading, setLoading] = useState(false);

    const loadAvailableShifts = useCallback(async () => {
        if (!userProfile?.groupId) return;

        try {
            setLoading(true);
            // Grup vardiyalarını getir
            const shiftsQuery = query(
                collection(db, 'shifts'),
                where('groupId', '==', userProfile.groupId),
                where('isActive', '==', true)
            );
            const shiftsSnapshot = await getDocs(shiftsQuery);

            // Mevcut atamalar için kontrol
            const assignmentsQuery = query(
                collection(db, 'shiftAssignments'),
                where('groupId', '==', userProfile.groupId),
                where('date', '==', selectedDate)
            );
            const assignmentsSnapshot = await getDocs(assignmentsQuery);
            const bookedShiftIds = assignmentsSnapshot.docs.map(doc => doc.data().shiftId);

            const shiftData = shiftsSnapshot.docs.map(doc => {
                const data = doc.data();
                return {
                    id: data.id,
                    date: selectedDate,
                    type: data.name,
                    startTime: `${data.startHour.toString().padStart(2, '0')}:00`,
                    endTime: `${data.endHour.toString().padStart(2, '0')}:00`,
                    duration: data.endHour - data.startHour,
                    fee: data.baseParticipationFee + (data.hourlyRate * (data.endHour - data.startHour)),
                    isBooked: bookedShiftIds.includes(data.id),
                    groupId: data.groupId
                };
            });

            setShifts(shiftData);
        } catch (error) {
            console.error('Error loading shifts:', error);
        } finally {
            setLoading(false);
        }
    }, [userProfile?.groupId, selectedDate]);

    useEffect(() => {
        loadAvailableShifts();
    }, [loadAvailableShifts]);

    const filteredShifts = shifts.filter(shift => {
        const isSameDate = shift.date === selectedDate;
        const isTypeMatch = filterType === "all" || shift.type === filterType;
        return isSameDate && isTypeMatch;
    });

    const handleFilterChange = (event: SelectChangeEvent<string>) => {
        setFilterType(event.target.value);
    };

    const handleBookShift = (shift: Shift) => {
        setSelectedShift(shift);
        setBookingDialogOpen(true);
    };

    const handleDialogClose = () => {
        setBookingDialogOpen(false);
        setSelectedShift(null);
        setBookingNotes("");
    };

    const handleConfirmBooking = async () => {
        if (selectedShift && userProfile?.id) {
            try {
                // Firestore'a vardiya ataması ekle
                await addDoc(collection(db, 'shiftAssignments'), {
                    userId: userProfile.id,
                    shiftId: selectedShift.id,
                    groupId: selectedShift.groupId,
                    date: selectedDate,
                    status: 'assigned',
                    isCompleted: false,
                    notes: bookingNotes,
                    createdAt: new Date()
                });

                // Local state'i güncelle
                const updatedShift = {...selectedShift, isBooked: true, notes: bookingNotes};
                setShifts(prevShifts => prevShifts.map(shift => shift.id === updatedShift.id ? updatedShift : shift));

                handleDialogClose();
                console.log('Vardiya başarıyla rezerve edildi!');
            } catch (error) {
                console.error('Vardiya rezervasyonu sırasında hata:', error);
            }
        }
    };

    const handlePreviousMonth = () => {
        const currentDate = new Date(selectedDate);
        currentDate.setMonth(currentDate.getMonth() - 1);
        setSelectedDate(currentDate.toISOString().split('T')[0]);
    };

    const handleNextMonth = () => {
        const currentDate = new Date(selectedDate);
        currentDate.setMonth(currentDate.getMonth() + 1);
        setSelectedDate(currentDate.toISOString().split('T')[0]);
    };

    return (
        <Container maxWidth="lg" sx={{py: 4}}>
            <motion.div
                initial={{opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.6}}
            >
                {/* Header */}
                <Box sx={{mb: 4}}>
                    <Typography variant="h4" sx={{fontWeight: "bold", mb: 1}}>
                        Vardiya Seçimi
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Müsait vardiyaları seçin ve kaydolun
                    </Typography>
                </Box>

                <Grid container spacing={3}>
                    {/* Calendar */}
                    <Grid size={{xs: 12, md: 8}}>
                        <Card>
                            <CardContent>
                                {/* Calendar Header */}
                                <Box sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    mb: 3
                                }}>
                                    <Button variant="outlined" onClick={handlePreviousMonth}>
                                        Önceki Ay
                                    </Button>
                                    <Typography variant="h5" sx={{fontWeight: "bold"}}>
                                        {new Date(selectedDate).toLocaleString('default', {
                                            month: 'long',
                                            year: 'numeric'
                                        })}
                                    </Typography>
                                    <Button variant="outlined" onClick={handleNextMonth}>
                                        Sonraki Ay
                                    </Button>
                                </Box>

                                {/* Filter by Type */}
                                <FormControl fullWidth sx={{mb: 2}}>
                                    <InputLabel>Vardiya Türü</InputLabel>
                                    <Select
                                        value={filterType}
                                        onChange={handleFilterChange}
                                        label="Vardiya Türü"
                                    >
                                        <MenuItem value="all">Tümü</MenuItem>
                                        <MenuItem value="Gündüz">Gündüz</MenuItem>
                                        <MenuItem value="Gece">Gece</MenuItem>
                                        <MenuItem value="Mesai">Mesai</MenuItem>
                                    </Select>
                                </FormControl>

                                {/* Shifts List */}
                                <Grid container spacing={2}>
                                    {filteredShifts.map((shift) => (
                                        <Grid size={{xs: 12, sm: 6, md: 4}} key={shift.id}>
                                            <Card variant="outlined" sx={{position: "relative"}}>
                                                <CardContent>
                                                    <Typography variant="h6" sx={{fontWeight: "bold", mb: 1}}>
                                                        {shift.type} Vardiyası
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary"
                                                                sx={{mb: 0.5}}>
                                                        {new Date(shift.date).toLocaleDateString('tr-TR')}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary"
                                                                sx={{mb: 0.5}}>
                                                        {shift.startTime} - {shift.endTime}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary" sx={{mb: 1}}>
                                                        Süre: {shift.duration} saat
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary" sx={{mb: 1}}>
                                                        Ücret: ₺{shift.fee.toLocaleString()}
                                                    </Typography>

                                                    <Button
                                                        variant="contained"
                                                        size="small"
                                                        onClick={() => handleBookShift(shift)}
                                                        disabled={shift.isBooked}
                                                        sx={{mt: 1}}
                                                    >
                                                        {shift.isBooked ? "Rezerve Edildi" : "Kaydol"}
                                                    </Button>
                                                </CardContent>
                                            </Card>
                                        </Grid>
                                    ))}
                                </Grid>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Booking Summary & Rules */}
                    <Grid size={{xs: 12, md: 4}}>
                        <Box sx={{display: "flex", flexDirection: "column", gap: 3}}>
                            {/* Summary */}
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" sx={{fontWeight: "bold", mb: 2}}>
                                        Rezervasyon Özeti
                                    </Typography>

                                    <Grid container spacing={2}>
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="body2" color="text.secondary">
                                                Toplam Vardiya
                                            </Typography>
                                            <Typography variant="h4" sx={{fontWeight: "bold"}}>
                                                {shifts.filter(shift => shift.isBooked).length}
                                            </Typography>
                                        </Grid>
                                        <Grid size={{xs: 6}}>
                                            <Typography variant="body2" color="text.secondary">
                                                Tahmini Kazanç
                                            </Typography>
                                            <Typography variant="h4" sx={{fontWeight: "bold"}}>
                                                ₺{shifts.filter(shift => shift.isBooked).reduce((total, shift) => total + shift.fee, 0).toLocaleString()}
                                            </Typography>
                                        </Grid>
                                    </Grid>
                                </CardContent>
                            </Card>

                            {/* Rules */}
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" sx={{fontWeight: "bold", mb: 2}}>
                                        Vardiya Kuralları
                                    </Typography>

                                    <Typography variant="body2" color="text.secondary" sx={{mb: 1}}>
                                        • Maksimum aylık vardiya: <strong>20</strong>
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{mb: 1}}>
                                        • Ardışık gece vardiyası: <strong>2</strong>
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{mb: 1}}>
                                        • Vardiya iptal süresi: <strong>24 saat</strong>
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        • Hafta sonu bonus: <strong>+20%</strong>
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Box>
                    </Grid>
                </Grid>
            </motion.div>

            {/* Booking Dialog */}
            <Dialog open={bookingDialogOpen} onClose={handleDialogClose}>
                <DialogTitle>Vardiya Kaydı</DialogTitle>
                <DialogContent>
                    {selectedShift && (
                        <Box>
                            <Typography variant="h6" sx={{mb: 2}}>
                                {selectedShift.type} Vardiyası
                            </Typography>
                            <Typography variant="body1" sx={{mb: 1}}>
                                <strong>Tarih:</strong> {new Date(selectedShift.date).toLocaleDateString('tr-TR')}
                            </Typography>
                            <Typography variant="body1" sx={{mb: 1}}>
                                <strong>Saat:</strong> {selectedShift.startTime} - {selectedShift.endTime}
                            </Typography>
                            <Typography variant="body1" sx={{mb: 1}}>
                                <strong>Süre:</strong> {selectedShift.duration} saat
                            </Typography>
                            <Typography variant="body1" sx={{mb: 2}}>
                                <strong>Ücret:</strong> ₺{selectedShift.fee.toLocaleString()}
                            </Typography>

                            <TextField
                                label="Notlar"
                                variant="outlined"
                                fullWidth
                                multiline
                                rows={4}
                                value={bookingNotes}
                                onChange={(e) => setBookingNotes(e.target.value)}
                                sx={{mb: 2}}
                            />
                        </Box>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleDialogClose}>
                        İptal
                    </Button>
                    <Button onClick={handleConfirmBooking} variant="contained">
                        Kaydı Tamamla
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default ShiftSelection;
