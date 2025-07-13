import React, {useState} from "react";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Checkbox,
    Container,
    Divider,
    FormControl,
    FormControlLabel,
    FormGroup,
    Grid,
    InputLabel,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    MenuItem,
    Paper,
    Select,
    Typography
} from "@mui/material";
import {motion} from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import GetAppIcon from "@mui/icons-material/GetApp";
import PreviewIcon from "@mui/icons-material/Preview";
import DescriptionIcon from "@mui/icons-material/Description";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SettingsIcon from "@mui/icons-material/Settings";

const ExportPage: React.FC = () => {
    const [exportType, setExportType] = useState("monthly");
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const [exportOptions, setExportOptions] = useState({
        includePersonalInfo: true,
        includeShiftDetails: true,
        includeEarningsBreakdown: true,
        includeDeductions: true,
        includeStatistics: true,
        includeGroupComparison: false,
        includeTaxInfo: true,
        includeCharts: true,
        includeSignature: true
    });

    const months = [
        "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
        "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
    ];

    const reportTypes = [
        {value: "monthly", label: "Aylık Rapor", description: "Seçilen ay için detaylı kazanç raporu"},
        {value: "quarterly", label: "Üç Aylık Rapor", description: "Çeyrek dönem kazanç özeti"},
        {value: "yearly", label: "Yıllık Rapor", description: "Yıllık kazanç ve performans raporu"},
        {value: "custom", label: "Özel Tarih Aralığı", description: "Belirlediğiniz tarih aralığı için rapor"},
        {value: "tax", label: "Vergi Raporu", description: "Vergi beyannamesi için detaylı rapor"}
    ];

    const previewData = {
        reportTitle: "Aylık Kazanç Raporu",
        period: `${months[selectedMonth]} ${selectedYear}`,
        doctorName: "Prof. Dr. Ahmet Yılmaz",
        hospital: "Ankara Şehir Hastanesi",
        branch: "Kardiyoloji",
        totalShifts: 18,
        totalHours: 156,
        grossEarning: 67500,
        totalDeductions: 14850,
        netEarning: 52650,
        sections: [
            {name: "Kişisel Bilgiler", pages: 1, included: exportOptions.includePersonalInfo},
            {name: "Vardiya Detayları", pages: 3, included: exportOptions.includeShiftDetails},
            {name: "Kazanç Dağılımı", pages: 2, included: exportOptions.includeEarningsBreakdown},
            {name: "Kesinti Detayları", pages: 2, included: exportOptions.includeDeductions},
            {name: "İstatistikler", pages: 2, included: exportOptions.includeStatistics},
            {name: "Grup Karşılaştırması", pages: 1, included: exportOptions.includeGroupComparison},
            {name: "Vergi Bilgileri", pages: 1, included: exportOptions.includeTaxInfo},
            {name: "Grafikler", pages: 2, included: exportOptions.includeCharts}
        ]
    };

    const handleOptionChange = (option: keyof typeof exportOptions) => {
        setExportOptions(prev => ({
            ...prev,
            [option]: !prev[option]
        }));
    };

    const handleExport = async () => {
        setLoading(true);
        setError("");
        setSuccess("");

        try {
            // Mock PDF generation
            await new Promise(resolve => setTimeout(resolve, 3000));

            // In a real application, this would generate and download a PDF
            setSuccess("PDF raporu başarıyla oluşturuldu ve indiriliyor...");

            // Mock download
            const fileName = `${exportType}_rapor_${selectedYear}_${selectedMonth + 1}.pdf`;
            console.log("Downloading:", fileName);

        } catch {
            setError("Rapor oluşturulurken bir hata oluştu");
        } finally {
            setLoading(false);
        }
    };

    const handlePreview = () => {
        // Mock preview functionality
        console.log("Opening preview...");
    };

    const totalPages = previewData.sections
        .filter(section => section.included)
        .reduce((total, section) => total + section.pages, 0);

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
                    <Box sx={{mb: 4}}>
                        <Typography variant="h4" sx={{fontWeight: "bold", mb: 1}}>
                            PDF Rapor Oluştur
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            Kazanç raporlarınızı PDF formatında dışa aktarın
                        </Typography>
                    </Box>

                    {success && (
                        <Alert severity="success" sx={{mb: 3}}>
                            {success}
                        </Alert>
                    )}

                    {error && (
                        <Alert severity="error" sx={{mb: 3}}>
                            {error}
                        </Alert>
                    )}

                    <Grid container spacing={3}>
                        {/* Export Configuration */}
                        <Grid size={{xs: 12, md: 8}}>
                            <Card>
                                <CardContent>
                                    <Box sx={{display: "flex", alignItems: "center", mb: 3}}>
                                        <SettingsIcon sx={{mr: 2, color: "#667eea"}}/>
                                        <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                            Rapor Ayarları
                                        </Typography>
                                    </Box>

                                    {/* Report Type Selection */}
                                    <Box sx={{mb: 4}}>
                                        <Typography variant="body1" sx={{fontWeight: "medium", mb: 2}}>
                                            Rapor Türü
                                        </Typography>
                                        <Grid container spacing={2}>
                                            {reportTypes.map((type) => (
                                                <Grid size={{xs: 12, sm: 6}} key={type.value}>
                                                    <Paper
                                                        sx={{
                                                            p: 2,
                                                            cursor: "pointer",
                                                            border: exportType === type.value ? "2px solid #667eea" : "1px solid #e0e0e0",
                                                            backgroundColor: exportType === type.value ? "#f0f4ff" : "white",
                                                            "&:hover": {
                                                                backgroundColor: exportType === type.value ? "#f0f4ff" : "#f5f5f5"
                                                            }
                                                        }}
                                                        onClick={() => setExportType(type.value)}
                                                    >
                                                        <Box sx={{display: "flex", alignItems: "center", mb: 1}}>
                                                            <DescriptionIcon sx={{mr: 1, color: "#667eea"}}/>
                                                            <Typography variant="body1" sx={{fontWeight: "medium"}}>
                                                                {type.label}
                                                            </Typography>
                                                        </Box>
                                                        <Typography variant="body2" color="text.secondary">
                                                            {type.description}
                                                        </Typography>
                                                    </Paper>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </Box>

                                    {/* Date Selection */}
                                    <Box sx={{mb: 4}}>
                                        <Typography variant="body1" sx={{fontWeight: "medium", mb: 2}}>
                                            Tarih Seçimi
                                        </Typography>
                                        <Grid container spacing={3}>
                                            <Grid size={{xs: 12, sm: 6}}>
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
                                            <Grid size={{xs: 12, sm: 6}}>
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
                                        </Grid>
                                    </Box>

                                    {/* Export Options */}
                                    <Box sx={{mb: 4}}>
                                        <Typography variant="body1" sx={{fontWeight: "medium", mb: 2}}>
                                            Rapor İçeriği
                                        </Typography>
                                        <FormGroup>
                                            <Grid container spacing={2}>
                                                <Grid size={{xs: 12, sm: 6}}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={exportOptions.includePersonalInfo}
                                                                onChange={() => handleOptionChange("includePersonalInfo")}
                                                            />
                                                        }
                                                        label="Kişisel Bilgiler"
                                                    />
                                                </Grid>
                                                <Grid size={{xs: 12, sm: 6}}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={exportOptions.includeShiftDetails}
                                                                onChange={() => handleOptionChange("includeShiftDetails")}
                                                            />
                                                        }
                                                        label="Vardiya Detayları"
                                                    />
                                                </Grid>
                                                <Grid size={{xs: 12, sm: 6}}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={exportOptions.includeEarningsBreakdown}
                                                                onChange={() => handleOptionChange("includeEarningsBreakdown")}
                                                            />
                                                        }
                                                        label="Kazanç Dağılımı"
                                                    />
                                                </Grid>
                                                <Grid size={{xs: 12, sm: 6}}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={exportOptions.includeDeductions}
                                                                onChange={() => handleOptionChange("includeDeductions")}
                                                            />
                                                        }
                                                        label="Kesinti Detayları"
                                                    />
                                                </Grid>
                                                <Grid size={{xs: 12, sm: 6}}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={exportOptions.includeStatistics}
                                                                onChange={() => handleOptionChange("includeStatistics")}
                                                            />
                                                        }
                                                        label="İstatistikler"
                                                    />
                                                </Grid>
                                                <Grid size={{xs: 12, sm: 6}}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={exportOptions.includeGroupComparison}
                                                                onChange={() => handleOptionChange("includeGroupComparison")}
                                                            />
                                                        }
                                                        label="Grup Karşılaştırması"
                                                    />
                                                </Grid>
                                                <Grid size={{xs: 12, sm: 6}}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={exportOptions.includeTaxInfo}
                                                                onChange={() => handleOptionChange("includeTaxInfo")}
                                                            />
                                                        }
                                                        label="Vergi Bilgileri"
                                                    />
                                                </Grid>
                                                <Grid size={{xs: 12, sm: 6}}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={exportOptions.includeCharts}
                                                                onChange={() => handleOptionChange("includeCharts")}
                                                            />
                                                        }
                                                        label="Grafikler ve Tablolar"
                                                    />
                                                </Grid>
                                                <Grid size={{xs: 12, sm: 6}}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={exportOptions.includeSignature}
                                                                onChange={() => handleOptionChange("includeSignature")}
                                                            />
                                                        }
                                                        label="Dijital İmza"
                                                    />
                                                </Grid>
                                            </Grid>
                                        </FormGroup>
                                    </Box>

                                    {/* Action Buttons */}
                                    <Box sx={{display: "flex", gap: 2, justifyContent: "flex-end"}}>
                                        <Button
                                            variant="outlined"
                                            startIcon={<PreviewIcon/>}
                                            onClick={handlePreview}
                                        >
                                            Önizleme
                                        </Button>
                                        <Button
                                            variant="contained"
                                            startIcon={<GetAppIcon/>}
                                            onClick={handleExport}
                                            disabled={loading}
                                            sx={{
                                                background: "linear-gradient(45deg, #667eea, #764ba2)",
                                                "&:hover": {
                                                    background: "linear-gradient(45deg, #5a67d8, #6b46c1)"
                                                }
                                            }}
                                        >
                                            {loading ? "Oluşturuluyor..." : "PDF Oluştur"}
                                        </Button>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Preview Panel */}
                        <Grid size={{xs: 12, md: 4}}>
                            <Card>
                                <CardContent>
                                    <Box sx={{display: "flex", alignItems: "center", mb: 3}}>
                                        <PictureAsPdfIcon sx={{mr: 2, color: "#ef4444"}}/>
                                        <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                            Rapor Önizleme
                                        </Typography>
                                    </Box>

                                    {/* Report Summary */}
                                    <Box sx={{mb: 3}}>
                                        <Typography variant="body1" sx={{fontWeight: "medium", mb: 1}}>
                                            {previewData.reportTitle}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{mb: 1}}>
                                            {previewData.period}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {previewData.doctorName} • {previewData.hospital}
                                        </Typography>
                                    </Box>

                                    <Divider sx={{my: 2}}/>

                                    {/* Key Metrics */}
                                    <Box sx={{mb: 3}}>
                                        <Typography variant="body1" sx={{fontWeight: "medium", mb: 2}}>
                                            Özet Bilgiler
                                        </Typography>
                                        <Grid container spacing={2}>
                                            <Grid size={{xs: 6}}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Toplam Vardiya
                                                </Typography>
                                                <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                                    {previewData.totalShifts}
                                                </Typography>
                                            </Grid>
                                            <Grid size={{xs: 6}}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Toplam Saat
                                                </Typography>
                                                <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                                    {previewData.totalHours}
                                                </Typography>
                                            </Grid>
                                            <Grid size={{xs: 6}}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Brüt Kazanç
                                                </Typography>
                                                <Typography variant="h6" sx={{fontWeight: "bold", color: "#10b981"}}>
                                                    ₺{previewData.grossEarning.toLocaleString()}
                                                </Typography>
                                            </Grid>
                                            <Grid size={{xs: 6}}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Net Kazanç
                                                </Typography>
                                                <Typography variant="h6" sx={{fontWeight: "bold", color: "#667eea"}}>
                                                    ₺{previewData.netEarning.toLocaleString()}
                                                </Typography>
                                            </Grid>
                                        </Grid>
                                    </Box>

                                    <Divider sx={{my: 2}}/>

                                    {/* Report Sections */}
                                    <Box sx={{mb: 3}}>
                                        <Typography variant="body1" sx={{fontWeight: "medium", mb: 2}}>
                                            Rapor Bölümleri
                                        </Typography>
                                        <List dense>
                                            {previewData.sections.map((section, index) => (
                                                <ListItem key={index} sx={{px: 0}}>
                                                    <ListItemIcon>
                                                        <CheckCircleIcon
                                                            sx={{
                                                                color: section.included ? "#10b981" : "#e0e0e0",
                                                                fontSize: 20
                                                            }}
                                                        />
                                                    </ListItemIcon>
                                                    <ListItemText
                                                        primary={section.name}
                                                        secondary={`${section.pages} sayfa`}
                                                        sx={{
                                                            "& .MuiListItemText-primary": {
                                                                fontSize: "0.875rem",
                                                                color: section.included ? "text.primary" : "text.secondary"
                                                            }
                                                        }}
                                                    />
                                                </ListItem>
                                            ))}
                                        </List>
                                    </Box>

                                    <Divider sx={{my: 2}}/>

                                    {/* Total Pages */}
                                    <Box sx={{textAlign: "center", p: 2, backgroundColor: "#f5f5f5", borderRadius: 2}}>
                                        <Typography variant="body2" color="text.secondary">
                                            Toplam Sayfa Sayısı
                                        </Typography>
                                        <Typography variant="h4" sx={{fontWeight: "bold", color: "#667eea"}}>
                                            {totalPages}
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </motion.div>
            </Container>
            <Footer/>
        </>
    );
};

export default ExportPage;
