import React, {useEffect, useState} from "react";
import {
    Alert,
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
    FormControl,
    FormControlLabel,
    Grid,
    IconButton,
    InputAdornment,
    InputLabel,
    MenuItem,
    Select,
    Switch,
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
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveIcon from "@mui/icons-material/Save";
import MoneyOffIcon from "@mui/icons-material/MoneyOff";
import PercentIcon from "@mui/icons-material/Percent";
import ReceiptIcon from "@mui/icons-material/Receipt";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import {useAuth} from "../hooks/useAuth";
import {getMonthlyPaymentsByUserId} from "../services/payment.service";

interface Deduction {
    id: number;
    name: string;
    type: string;
    calculationType: string;
    value: number;
    frequency: string;
    isActive: boolean;
    description: string;
    minimumAmount: number;
    maximumAmount: number | null;
    appliesTo: string;
}

const DeductionManagement: React.FC = () => {
    const {userProfile} = useAuth();
    const [deductionDialogOpen, setDeductionDialogOpen] = useState(false);
    const [editingDeduction, setEditingDeduction] = useState<Deduction | null>(null);
    const [success, setSuccess] = useState("");

    const [deductions, setDeductions] = useState([
        {
            id: 1,
            name: "Gelir Vergisi",
            type: "Vergi",
            calculationType: "percentage",
            value: 15,
            frequency: "monthly",
            isActive: true,
            description: "Aylık gelir vergisi kesintisi",
            minimumAmount: 0,
            maximumAmount: null,
            appliesTo: "gross"
        },
        {
            id: 2,
            name: "SGK Primi",
            type: "Sosyal Güvenlik",
            calculationType: "percentage",
            value: 6,
            frequency: "monthly",
            isActive: true,
            description: "Sosyal güvenlik kurumu primi",
            minimumAmount: 0,
            maximumAmount: null,
            appliesTo: "gross"
        },
        {
            id: 3,
            name: "Damga Vergisi",
            type: "Vergi",
            calculationType: "percentage",
            value: 0.759,
            frequency: "monthly",
            isActive: true,
            description: "Damga vergisi kesintisi",
            minimumAmount: 0,
            maximumAmount: null,
            appliesTo: "gross"
        },
        {
            id: 4,
            name: "Sendika Aidatı",
            type: "Diğer",
            calculationType: "fixed",
            value: 150,
            frequency: "monthly",
            isActive: true,
            description: "Aylık sendika aidatı",
            minimumAmount: 150,
            maximumAmount: 150,
            appliesTo: "gross"
        },
        {
            id: 5,
            name: "Gece Vardiyası Ek Vergisi",
            type: "Vergi",
            calculationType: "percentage",
            value: 2,
            frequency: "per_shift",
            isActive: true,
            description: "Gece vardiyası için ek vergi",
            minimumAmount: 0,
            maximumAmount: null,
            appliesTo: "bonus"
        },
        {
            id: 6,
            name: "Meslek Odası Aidatı",
            type: "Diğer",
            calculationType: "fixed",
            value: 200,
            frequency: "monthly",
            isActive: false,
            description: "Doktorlar odası aidatı",
            minimumAmount: 200,
            maximumAmount: 200,
            appliesTo: "gross"
        }
    ]);

    const [newDeduction, setNewDeduction] = useState<Omit<Deduction, 'id'>>({
        name: "",
        type: "Vergi",
        calculationType: "percentage",
        value: 0,
        frequency: "monthly",
        isActive: true,
        description: "",
        minimumAmount: 0,
        maximumAmount: null,
        appliesTo: "gross"
    });

    const [currentMonthData, setCurrentMonthData] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const deductionTypes = ["Vergi", "Sosyal Güvenlik", "Sigorta", "Diğer"];
    const calculationTypes = [
        {value: "percentage", label: "Yüzde (%)"},
        {value: "fixed", label: "Sabit Tutar (₺)"}
    ];
    const frequencies = [
        {value: "monthly", label: "Aylık"},
        {value: "per_shift", label: "Vardiya Başına"},
        {value: "yearly", label: "Yıllık"}
    ];
    const appliesTo = [
        {value: "gross", label: "Brüt Kazanç"},
        {value: "net", label: "Net Kazanç"},
        {value: "bonus", label: "Bonus Ödemeler"}
    ];

    useEffect(() => {
        loadCurrentMonthData();
    }, []);

    const loadCurrentMonthData = async () => {
        if (!userProfile?.id) return;

        try {
            setLoading(true);
            const payments = await getMonthlyPaymentsByUserId(userProfile.id);
            const currentMonth = new Date().toISOString().slice(0, 7);
            const monthData = payments.find(p => p.month === currentMonth);
            setCurrentMonthData(monthData);
        } catch (error) {
            console.error('Error loading current month data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddDeduction = () => {
        setEditingDeduction(null);
        setNewDeduction({
            name: "",
            type: "Vergi",
            calculationType: "percentage",
            value: 0,
            frequency: "monthly",
            isActive: true,
            description: "",
            minimumAmount: 0,
            maximumAmount: null,
            appliesTo: "gross"
        });
        setDeductionDialogOpen(true);
    };

    const handleEditDeduction = (deduction: Deduction) => {
        setEditingDeduction(deduction);
        setNewDeduction({
            name: deduction.name,
            type: deduction.type,
            calculationType: deduction.calculationType,
            value: deduction.value,
            frequency: deduction.frequency,
            isActive: deduction.isActive,
            description: deduction.description,
            minimumAmount: deduction.minimumAmount,
            maximumAmount: deduction.maximumAmount,
            appliesTo: deduction.appliesTo
        });
        setDeductionDialogOpen(true);
    };

    const handleSaveDeduction = () => {
        if (editingDeduction) {
            // Update existing deduction
            setDeductions(prev =>
                prev.map(deduction =>
                    deduction.id === editingDeduction.id
                        ? {...newDeduction, id: editingDeduction.id}
                        : deduction
                )
            );
            setSuccess("Kesinti başarıyla güncellendi");
        } else {
            // Add new deduction
            setDeductions(prev => [
                ...prev,
                {...newDeduction, id: Date.now()}
            ]);
            setSuccess("Yeni kesinti başarıyla eklendi");
        }
        setDeductionDialogOpen(false);
    };

    const handleDeleteDeduction = (id: number) => {
        setDeductions(prev => prev.filter(deduction => deduction.id !== id));
        setSuccess("Kesinti silindi");
    };

    const handleToggleActive = (id: number) => {
        setDeductions(prev =>
            prev.map(deduction =>
                deduction.id === id
                    ? {...deduction, isActive: !deduction.isActive}
                    : deduction
            )
        );
    };

    const handleDeductionChange = (field: string, value: string | number | boolean) => {
        setNewDeduction(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const getTypeColor = (type: string) => {
        switch (type) {
            case "Vergi":
                return "#ef4444";
            case "Sosyal Güvenlik":
                return "#f59e0b";
            case "Sigorta":
                return "#10b981";
            case "Diğer":
                return "#6b7280";
            default:
                return "#6b7280";
        }
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case "Vergi":
                return <ReceiptIcon/>;
            case "Sosyal Güvenlik":
                return <AccountBalanceIcon/>;
            case "Sigorta":
                return <AccountBalanceIcon/>;
            case "Diğer":
                return <MoneyOffIcon/>;
            default:
                return <MoneyOffIcon/>;
        }
    };

    const calculateTotalDeductions = () => {
        const grossSalary = currentMonthData?.grossAmount || 0;
        let totalDeductions = 0;

        deductions.filter(d => d.isActive).forEach(deduction => {
            if (deduction.calculationType === "percentage") {
                totalDeductions += (grossSalary * deduction.value) / 100;
            } else {
                totalDeductions += deduction.value;
            }
        });

        return totalDeductions;
    };

    const totalDeductions = calculateTotalDeductions();
    const grossSalary = currentMonthData?.grossAmount || 0;
    const netSalary = grossSalary - totalDeductions;

    return (
        <>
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
                                Kesinti Yönetimi
                            </Typography>
                            <Typography variant="body1" color="text.secondary">
                                Vergi, SGK ve diğer kesintilerinizi yönetin
                            </Typography>
                        </Box>
                        <Button
                            variant="contained"
                            startIcon={<AddIcon/>}
                            onClick={handleAddDeduction}
                            sx={{
                                background: "linear-gradient(45deg, #667eea, #764ba2)",
                                "&:hover": {
                                    background: "linear-gradient(45deg, #5a67d8, #6b46c1)"
                                }
                            }}
                        >
                            Kesinti Ekle
                        </Button>
                    </Box>

                    {success && (
                        <Alert severity="success" sx={{mb: 3}}>
                            {success}
                        </Alert>
                    )}

                    {/* Summary Cards */}
                    <Grid container spacing={3} sx={{mb: 4}}>
                        <Grid size={{xs: 12, sm: 6, md: 3}}>
                            <Card sx={{
                                background: "linear-gradient(45deg, #10b981, #059669)",
                                color: "white"
                            }}>
                                <CardContent>
                                    <Typography variant="h6" sx={{mb: 1}}>
                                        Brüt Maaş (Örnek)
                                    </Typography>
                                    <Typography variant="h4" sx={{fontWeight: "bold"}}>
                                        ₺{grossSalary.toLocaleString()}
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
                                    <Typography variant="h6" sx={{mb: 1}}>
                                        Toplam Kesinti
                                    </Typography>
                                    <Typography variant="h4" sx={{fontWeight: "bold"}}>
                                        ₺{totalDeductions.toLocaleString()}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid size={{xs: 12, sm: 6, md: 3}}>
                            <Card sx={{
                                background: "linear-gradient(45deg, #667eea, #764ba2)",
                                color: "white"
                            }}>
                                <CardContent>
                                    <Typography variant="h6" sx={{mb: 1}}>
                                        Net Maaş
                                    </Typography>
                                    <Typography variant="h4" sx={{fontWeight: "bold"}}>
                                        ₺{netSalary.toLocaleString()}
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
                                    <Typography variant="h6" sx={{mb: 1}}>
                                        Kesinti Oranı
                                    </Typography>
                                    <Typography variant="h4" sx={{fontWeight: "bold"}}>
                                        %{((totalDeductions / grossSalary) * 100).toFixed(1)}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>

                    {/* Deductions Table */}
                    <Card>
                        <CardContent>
                            <Typography variant="h6" sx={{fontWeight: "bold", mb: 3}}>
                                Kesinti Listesi
                            </Typography>

                            <TableContainer>
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>Kesinti Adı</TableCell>
                                            <TableCell>Tür</TableCell>
                                            <TableCell>Hesaplama</TableCell>
                                            <TableCell>Değer</TableCell>
                                            <TableCell>Sıklık</TableCell>
                                            <TableCell>Uygulanan</TableCell>
                                            <TableCell>Durum</TableCell>
                                            <TableCell>İşlemler</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {deductions.map((deduction) => (
                                            <TableRow key={deduction.id}>
                                                <TableCell>
                                                    <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                                                        <Box sx={{color: getTypeColor(deduction.type)}}>
                                                            {getTypeIcon(deduction.type)}
                                                        </Box>
                                                        <Box>
                                                            <Typography variant="body2" sx={{fontWeight: "medium"}}>
                                                                {deduction.name}
                                                            </Typography>
                                                            <Typography variant="caption" color="text.secondary">
                                                                {deduction.description}
                                                            </Typography>
                                                        </Box>
                                                    </Box>
                                                </TableCell>
                                                <TableCell>
                                                    <Chip
                                                        label={deduction.type}
                                                        size="small"
                                                        sx={{
                                                            backgroundColor: getTypeColor(deduction.type),
                                                            color: "white"
                                                        }}
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    {deduction.calculationType === "percentage" ? "Yüzde" : "Sabit"}
                                                </TableCell>
                                                <TableCell>
                                                    {deduction.calculationType === "percentage"
                                                        ? `%${deduction.value}`
                                                        : `₺${deduction.value.toLocaleString()}`
                                                    }
                                                </TableCell>
                                                <TableCell>
                                                    {frequencies.find(f => f.value === deduction.frequency)?.label}
                                                </TableCell>
                                                <TableCell>
                                                    {appliesTo.find(a => a.value === deduction.appliesTo)?.label}
                                                </TableCell>
                                                <TableCell>
                                                    <Switch
                                                        checked={deduction.isActive}
                                                        onChange={() => handleToggleActive(deduction.id)}
                                                        size="small"
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    <IconButton
                                                        onClick={() => handleEditDeduction(deduction)}
                                                        color="primary"
                                                        size="small"
                                                    >
                                                        <EditIcon/>
                                                    </IconButton>
                                                    <IconButton
                                                        onClick={() => handleDeleteDeduction(deduction.id)}
                                                        color="error"
                                                        size="small"
                                                    >
                                                        <DeleteIcon/>
                                                    </IconButton>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Add/Edit Deduction Dialog */}
                <Dialog open={deductionDialogOpen} onClose={() => setDeductionDialogOpen(false)} maxWidth="md"
                        fullWidth>
                    <DialogTitle>
                        {editingDeduction ? "Kesinti Düzenle" : "Yeni Kesinti Ekle"}
                    </DialogTitle>
                    <DialogContent>
                        <Grid container spacing={3} sx={{mt: 1}}>
                            <Grid size={{xs: 12, sm: 6}}>
                                <TextField
                                    fullWidth
                                    label="Kesinti Adı"
                                    value={newDeduction.name}
                                    onChange={(e) => handleDeductionChange("name", e.target.value)}
                                    placeholder="Gelir Vergisi"
                                    required
                                />
                            </Grid>

                            <Grid size={{xs: 12, sm: 6}}>
                                <FormControl fullWidth>
                                    <InputLabel>Kesinti Türü</InputLabel>
                                    <Select
                                        value={newDeduction.type}
                                        onChange={(e) => handleDeductionChange("type", e.target.value)}
                                        label="Kesinti Türü"
                                    >
                                        {deductionTypes.map((type) => (
                                            <MenuItem key={type} value={type}>
                                                {type}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid size={{xs: 12, sm: 6}}>
                                <FormControl fullWidth>
                                    <InputLabel>Hesaplama Türü</InputLabel>
                                    <Select
                                        value={newDeduction.calculationType}
                                        onChange={(e) => handleDeductionChange("calculationType", e.target.value)}
                                        label="Hesaplama Türü"
                                    >
                                        {calculationTypes.map((type) => (
                                            <MenuItem key={type.value} value={type.value}>
                                                {type.label}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid size={{xs: 12, sm: 6}}>
                                <TextField
                                    fullWidth
                                    label="Değer"
                                    type="number"
                                    value={newDeduction.value}
                                    onChange={(e) => handleDeductionChange("value", Number(e.target.value))}
                                    slotProps={{
                                        input: {
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    {newDeduction.calculationType === "percentage" ?
                                                        <PercentIcon/> : "₺"}
                                                </InputAdornment>
                                            )
                                        }
                                    }}
                                    required
                                />
                            </Grid>

                            <Grid size={{xs: 12, sm: 6}}>
                                <FormControl fullWidth>
                                    <InputLabel>Sıklık</InputLabel>
                                    <Select
                                        value={newDeduction.frequency}
                                        onChange={(e) => handleDeductionChange("frequency", e.target.value)}
                                        label="Sıklık"
                                    >
                                        {frequencies.map((freq) => (
                                            <MenuItem key={freq.value} value={freq.value}>
                                                {freq.label}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid size={{xs: 12, sm: 6}}>
                                <FormControl fullWidth>
                                    <InputLabel>Uygulanacak</InputLabel>
                                    <Select
                                        value={newDeduction.appliesTo}
                                        onChange={(e) => handleDeductionChange("appliesTo", e.target.value)}
                                        label="Uygulanacak"
                                    >
                                        {appliesTo.map((apply) => (
                                            <MenuItem key={apply.value} value={apply.value}>
                                                {apply.label}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid size={{xs: 12}}>
                                <TextField
                                    fullWidth
                                    label="Açıklama"
                                    multiline
                                    rows={3}
                                    value={newDeduction.description}
                                    onChange={(e) => handleDeductionChange("description", e.target.value)}
                                    placeholder="Kesinti ile ilgili detaylar..."
                                />
                            </Grid>

                            <Grid size={{xs: 12}}>
                                <FormControlLabel
                                    control={
                                        <Switch
                                            checked={newDeduction.isActive}
                                            onChange={(e) => handleDeductionChange("isActive", e.target.checked)}
                                        />
                                    }
                                    label="Kesinti aktif"
                                />
                            </Grid>
                        </Grid>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setDeductionDialogOpen(false)}>
                            İptal
                        </Button>
                        <Button onClick={handleSaveDeduction} variant="contained" startIcon={<SaveIcon/>}>
                            Kaydet
                        </Button>
                    </DialogActions>
                </Dialog>
            </Container>
        </>
    );
};

export default DeductionManagement;
