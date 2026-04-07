import React, {useEffect, useState} from "react";
import {
    Alert,
    Autocomplete,
    Box,
    Button,
    Checkbox,
    Chip,
    Container,
    FormControl,
    FormControlLabel,
    Grid,
    InputLabel,
    Link,
    MenuItem,
    Paper,
    Radio,
    RadioGroup,
    Select,
    Step,
    StepLabel,
    Stepper,
    TextField,
    Typography
} from "@mui/material";
import {motion} from "framer-motion";
import {useNavigate} from "react-router-dom";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import {createUserWithEmailAndPassword} from "firebase/auth";
import {auth} from "../firebase/firebase";
import {createUser} from "../services/user.service";
import {getActiveGroups} from "../services/group.service";
import type {Group} from "../types/group";
import {Title, UserRole} from "../types/enums";
import "./Register.css";

const Register: React.FC = () => {
    const [activeStep, setActiveStep] = useState(0);
    const [formData, setFormData] = useState({
        fullName: "",
        title: "",
        email: "",
        password: "",
        confirmPassword: "",
        city: "",
        district: "",
        hospital: "",
        branch: "",
        role: "",
        groupSelection: "",
        newGroupName: "",
        specialty: "",
        phone: "",
        diplomaNumber: "",
        registrationNumber: "",
        agreedToTerms: false
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [availableGroups, setAvailableGroups] = useState<Group[]>([]);
    const [loadingGroups, setLoadingGroups] = useState(false);
    const navigate = useNavigate();

    const steps = ["Kişisel Bilgiler", "Çalışma Bilgileri", "Grup Seçimi"];

    const cities = [
        "Ankara", "İstanbul", "İzmir", "Bursa", "Antalya", "Adana", "Konya",
        "Gaziantep", "Şanlıurfa", "Kocaeli", "Mersin", "Diyarbakır", "Hatay"
    ];

    const districts = {
        "Ankara": ["Çankaya", "Keçiören", "Yenimahalle", "Mamak", "Sincan", "Etimesgut"],
        "Istanbul": ["Kadıköy", "Beşiktaş", "Şişli", "Üsküdar", "Fatih", "Beyoğlu"],
        "Izmir": ["Konak", "Karşıyaka", "Bornova", "Buca", "Çiğli", "Gaziemir"]
    };

    const branches = [
        "Kardiyoloji", "Nöroloji", "Ortopedi", "Üroloji", "Göğüs Cerrahisi",
        "Anestezi", "Radyoloji", "Acil Tıp", "İç Hastalıkları", "Çocuk Hastalıkları",
        "Kadın Hastalıkları", "Genel Cerrahi", "Kulak Burun Boğaz", "Göz Hastalıkları"
    ];

    useEffect(() => {
        loadAvailableGroups();
    }, []);

    const loadAvailableGroups = async () => {
        setLoadingGroups(true);
        try {
            const groups = await getActiveGroups();
            setAvailableGroups(groups);
        } catch (error) {
            console.error('Error loading groups:', error);
        } finally {
            setLoadingGroups(false);
        }
    };

    const handleInputChange = (field: string, value: string | boolean) => {
        setFormData(prev => ({...prev, [field]: value}));
    };

    const handleNext = () => {
        if (activeStep < steps.length - 1) {
            setActiveStep(prev => prev + 1);
        }
    };

    const handleBack = () => {
        if (activeStep > 0) {
            setActiveStep(prev => prev - 1);
        }
    };

    const handleSubmit = async () => {
        setLoading(true);
        setError("");

        try {
            // Form validasyonu
            if (formData.password !== formData.confirmPassword) {
                setError("Şifreler eşleşmiyor");
                return;
            }

            if (!formData.agreedToTerms) {
                setError("Kullanım şartlarını kabul etmelisiniz");
                return;
            }

            // Firebase Auth ile kullanıcı oluştur
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                formData.email,
                formData.password
            );

            // Firestore'a kullanıcı profili kaydet
            await createUser({
                id: userCredential.user.uid,
                email: formData.email,
                fullName: formData.fullName,
                title: formData.title as Title,
                role: formData.role as UserRole,
                groupId: formData.groupSelection === "new" ? -1 : parseInt(formData.groupSelection) || -1,
                city: formData.city,
                district: formData.district,
                hospital: formData.hospital,
                department: formData.branch,
                emailVerified: false,
                showTitlePublicly: true,
                phoneNumber: formData.phone
            });

            // Başarılı kayıt sonrası dashboard'a yönlendir
            navigate("/dashboard");
        } catch (error: unknown) {
            console.error("Registration error:", error);
            const errorMessage = error instanceof Error ? error.message : "Kayıt işlemi sırasında bir hata oluştu";
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const renderStepContent = (step: number) => {
        switch (step) {
            case 0:
                return (
                    <Grid container spacing={3}>
                        <Grid size={{xs: 12}}>
                            <TextField
                                fullWidth
                                label="Ad Soyad"
                                variant="outlined"
                                value={formData.fullName}
                                onChange={(e) => handleInputChange("fullName", e.target.value)}
                                placeholder="Dr. Ahmet Yılmaz"
                                required
                            />
                        </Grid>
                        <Grid size={{xs: 12, sm: 6}}>
                            <FormControl fullWidth>
                                <InputLabel>Unvan</InputLabel>
                                <Select
                                    value={formData.title}
                                    onChange={(e) => handleInputChange("title", e.target.value)}
                                    label="Unvan"
                                    required
                                >
                                    <MenuItem value="Dr.">Dr.</MenuItem>
                                    <MenuItem value="Prof. Dr.">Prof. Dr.</MenuItem>
                                    <MenuItem value="Doç. Dr.">Doç. Dr.</MenuItem>
                                    <MenuItem value="Uz. Dr.">Uz. Dr.</MenuItem>
                                    <MenuItem value="Hemşire">Hemşire</MenuItem>
                                    <MenuItem value="Teknisyen">Teknisyen</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid size={{xs: 12, sm: 6}}>
                            <FormControl fullWidth>
                                <InputLabel>Uzmanlık Alanı</InputLabel>
                                <Select
                                    value={formData.specialty}
                                    onChange={(e) => handleInputChange("specialty", e.target.value)}
                                    label="Uzmanlık Alanı"
                                    required
                                >
                                    <MenuItem value="Anestezi">Anestezi ve Reanimasyon</MenuItem>
                                    <MenuItem value="Dahiliye">Dahiliye</MenuItem>
                                    <MenuItem value="Cerrahiye">Genel Cerrahi</MenuItem>
                                    <MenuItem value="Çocuk">Çocuk Sağlığı</MenuItem>
                                    <MenuItem value="Jinekolog">Jinekolog</MenuItem>
                                    <MenuItem value="Hemşire">Hemşire</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid size={{xs: 12, sm: 6}}>
                            <TextField
                                fullWidth
                                label="Telefon"
                                variant="outlined"
                                value={formData.phone}
                                onChange={(e) => handleInputChange("phone", e.target.value)}
                                placeholder="0555 123 45 67"
                                required
                            />
                        </Grid>
                        <Grid size={{xs: 12, sm: 6}}>
                            <TextField
                                fullWidth
                                label="Email"
                                type="email"
                                variant="outlined"
                                value={formData.email}
                                onChange={(e) => handleInputChange("email", e.target.value)}
                                placeholder="ahmet@example.com"
                                required
                            />
                        </Grid>
                        <Grid size={{xs: 12, sm: 6}}>
                            <TextField
                                fullWidth
                                label="Diploma No"
                                variant="outlined"
                                value={formData.diplomaNumber}
                                onChange={(e) => handleInputChange("diplomaNumber", e.target.value)}
                                placeholder="12345"
                                required
                            />
                        </Grid>
                        <Grid size={{xs: 12, sm: 6}}>
                            <TextField
                                fullWidth
                                label="Sicil No"
                                variant="outlined"
                                value={formData.registrationNumber}
                                onChange={(e) => handleInputChange("registrationNumber", e.target.value)}
                                placeholder="67890"
                                required
                            />
                        </Grid>
                        <Grid size={{xs: 12}}>
                            <TextField
                                fullWidth
                                label="Çalıştığı Hastane"
                                variant="outlined"
                                value={formData.hospital}
                                onChange={(e) => handleInputChange("hospital", e.target.value)}
                                placeholder="Ankara Üniversitesi Hastanesi"
                                required
                            />
                        </Grid>
                        <Grid size={{xs: 12, sm: 6}}>
                            <TextField
                                fullWidth
                                label="Şifre"
                                type="password"
                                variant="outlined"
                                value={formData.password}
                                onChange={(e) => handleInputChange("password", e.target.value)}
                                required
                            />
                        </Grid>
                        <Grid size={{xs: 12, sm: 6}}>
                            <TextField
                                fullWidth
                                label="Şifre Tekrarı"
                                type="password"
                                variant="outlined"
                                value={formData.confirmPassword}
                                onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                                required
                            />
                        </Grid>
                        <Grid size={{xs: 12}}>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={formData.agreedToTerms}
                                        onChange={(e) => handleInputChange("agreedToTerms", e.target.checked)}
                                        color="primary"
                                    />
                                }
                                label="Kullanım şartlarını ve gizlilik politikasını kabul ediyorum"
                            />
                        </Grid>
                    </Grid>
                );
            case 1:
                return (
                    <Grid container spacing={3}>
                        <Grid size={{xs: 12, sm: 6}}>
                            <Autocomplete
                                options={cities}
                                value={formData.city}
                                onChange={(_, value) => handleInputChange("city", value || "")}
                                renderInput={(params) => (
                                    <TextField {...params} label="İl" required/>
                                )}
                            />
                        </Grid>
                        <Grid size={{xs: 12, sm: 6}}>
                            <Autocomplete
                                options={districts[formData.city as keyof typeof districts] || []}
                                value={formData.district}
                                onChange={(_, value) => handleInputChange("district", value || "")}
                                renderInput={(params) => (
                                    <TextField {...params} label="İlçe" required/>
                                )}
                                disabled={!formData.city}
                            />
                        </Grid>
                        <Grid size={{xs: 12}}>
                            <TextField
                                fullWidth
                                label="Hastane"
                                variant="outlined"
                                value={formData.hospital}
                                onChange={(e) => handleInputChange("hospital", e.target.value)}
                                placeholder="Ankara Şehir Hastanesi"
                                required
                            />
                        </Grid>
                        <Grid size={{xs: 12, sm: 6}}>
                            <Autocomplete
                                options={branches}
                                value={formData.branch}
                                onChange={(_, value) => handleInputChange("branch", value || "")}
                                renderInput={(params) => (
                                    <TextField {...params} label="Branş" required/>
                                )}
                            />
                        </Grid>
                        <Grid size={{xs: 12, sm: 6}}>
                            <FormControl fullWidth>
                                <Typography variant="body2" color="text.secondary" sx={{mb: 1}}>
                                    Rol
                                </Typography>
                                <RadioGroup
                                    value={formData.role}
                                    onChange={(e) => handleInputChange("role", e.target.value)}
                                >
                                    <FormControlLabel
                                        value="doctor"
                                        control={<Radio/>}
                                        label="Doktor"
                                    />
                                    <FormControlLabel
                                        value="chief"
                                        control={<Radio/>}
                                        label="Başhekim/Şef"
                                    />
                                </RadioGroup>
                            </FormControl>
                        </Grid>
                    </Grid>
                );
            case 2:
                return (
                    <Grid container spacing={3}>
                        <Grid size={{xs: 12}}>
                            <Typography variant="h6" gutterBottom>
                                Grup Seçimi
                            </Typography>
                            <FormControl fullWidth>
                                <RadioGroup
                                    value={formData.groupSelection}
                                    onChange={(e) => handleInputChange("groupSelection", e.target.value)}
                                >
                                    <FormControlLabel
                                        value="existing"
                                        control={<Radio/>}
                                        label="Mevcut Gruba Katıl"
                                    />
                                    <FormControlLabel
                                        value="new"
                                        control={<Radio/>}
                                        label="Yeni Grup Oluştur"
                                    />
                                </RadioGroup>
                            </FormControl>
                        </Grid>

                        {formData.groupSelection === "existing" && (
                            <Grid size={{xs: 12}}>
                                <Typography variant="body2" color="text.secondary" sx={{mb: 2}}>
                                    Mevcut Gruplar
                                </Typography>
                                {loadingGroups ? (
                                    <Typography>Gruplar yükleniyor...</Typography>
                                ) : availableGroups.length === 0 ? (
                                    <Typography>Henüz aktif grup bulunmuyor.</Typography>
                                ) : (
                                    availableGroups.map((group) => (
                                        <Paper
                                            key={group.id}
                                            sx={{
                                                p: 2,
                                                mb: 2,
                                                cursor: "pointer",
                                                "&:hover": {backgroundColor: "#f5f5f5"}
                                            }}
                                            onClick={() => handleInputChange("groupSelection", group.id.toString())}
                                        >
                                            <Box sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center"
                                            }}>
                                                <Box>
                                                    <Typography variant="body1">{group.name}</Typography>
                                                    <Typography variant="caption" color="text.secondary">
                                                        {group.hospital} • {group.city}
                                                    </Typography>
                                                </Box>
                                                <Chip
                                                    label="Grup"
                                                    size="small"
                                                    color="primary"
                                                    variant="outlined"
                                                />
                                            </Box>
                                        </Paper>
                                    ))
                                )}
                            </Grid>
                        )}

                        {formData.groupSelection === "new" && (
                            <Grid size={{xs: 12}}>
                                <TextField
                                    fullWidth
                                    label="Grup Adı"
                                    variant="outlined"
                                    value={formData.newGroupName}
                                    onChange={(e) => handleInputChange("newGroupName", e.target.value)}
                                    placeholder="Ankara Şehir Hastanesi Kardiyoloji Grubu"
                                    required
                                />
                            </Grid>
                        )}
                    </Grid>
                );
            default:
                return null;
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                py: 4
            }}
        >
            <Container maxWidth="md">
                <motion.div
                    initial={{opacity: 0, y: 50}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.8}}
                >
                    <Paper
                        elevation={12}
                        sx={{
                            p: 4,
                            borderRadius: 3,
                            background: "rgba(255, 255, 255, 0.95)",
                            backdropFilter: "blur(10px)"
                        }}
                    >
                        {/* Header */}
                        <Box sx={{textAlign: "center", mb: 4}}>
                            <Box
                                sx={{
                                    width: 60,
                                    height: 60,
                                    mx: "auto",
                                    mb: 2,
                                    background: "linear-gradient(45deg, #667eea, #764ba2)",
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                }}
                            >
                                <LocalHospitalIcon sx={{fontSize: 30, color: "white"}}/>
                            </Box>
                            <Typography variant="h4" sx={{fontWeight: "bold", color: "#333", mb: 1}}>
                                Sermayem'e Katılın
                            </Typography>
                            <Typography variant="body1" color="text.secondary">
                                Hesabınızı oluşturun ve döner sermaye takibini başlatın
                            </Typography>
                        </Box>

                        {/* Stepper */}
                        <Stepper activeStep={activeStep} sx={{mb: 4}}>
                            {steps.map((label) => (
                                <Step key={label}>
                                    <StepLabel>{label}</StepLabel>
                                </Step>
                            ))}
                        </Stepper>

                        {error && (
                            <Alert severity="error" sx={{mb: 3}}>
                                {error}
                            </Alert>
                        )}

                        {/* Form Content */}
                        <Box sx={{mb: 4}}>
                            {renderStepContent(activeStep)}
                        </Box>

                        {/* Navigation Buttons */}
                        <Box sx={{display: "flex", justifyContent: "space-between"}}>
                            <Button
                                onClick={handleBack}
                                disabled={activeStep === 0}
                                variant="outlined"
                            >
                                Geri
                            </Button>

                            <Box sx={{display: "flex", gap: 2}}>
                                <Link href="/login" sx={{alignSelf: "center"}}>
                                    <Typography variant="body2" color="primary">
                                        Zaten hesabınız var mı?
                                    </Typography>
                                </Link>

                                {activeStep === steps.length - 1 ? (
                                    <Button
                                        onClick={handleSubmit}
                                        disabled={loading}
                                        variant="contained"
                                        sx={{
                                            background: "linear-gradient(45deg, #667eea, #764ba2)",
                                            "&:hover": {
                                                background: "linear-gradient(45deg, #5a67d8, #6b46c1)"
                                            }
                                        }}
                                    >
                                        {loading ? "Kaydediliyor..." : "Kayıt Ol"}
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={handleNext}
                                        variant="contained"
                                        sx={{
                                            background: "linear-gradient(45deg, #667eea, #764ba2)",
                                            "&:hover": {
                                                background: "linear-gradient(45deg, #5a67d8, #6b46c1)"
                                            }
                                        }}
                                    >
                                        İleri
                                    </Button>
                                )}
                            </Box>
                        </Box>
                    </Paper>
                </motion.div>
            </Container>
        </Box>
    );
};

export default Register;
