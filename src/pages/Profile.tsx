import React, {useState} from "react";
import {
    Alert,
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    Container,
    Divider,
    FormControlLabel,
    Grid,
    List,
    ListItem,
    ListItemText,
    Switch,
    TextField,
    Typography
} from "@mui/material";
import {motion} from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PersonIcon from "@mui/icons-material/Person";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import NotificationsIcon from "@mui/icons-material/Notifications";
import BusinessIcon from "@mui/icons-material/Business";
import VerifiedIcon from "@mui/icons-material/Verified";
import WarningIcon from "@mui/icons-material/Warning";
import "./Profile.css";

const Profile: React.FC = () => {
    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const [profileData, setProfileData] = useState({
        fullName: "Dr. Ahmet Yılmaz",
        title: "Prof. Dr.",
        email: "ahmet.yilmaz@example.com",
        phone: "+90 532 123 45 67",
        branch: "Kardiyoloji",
        hospital: "Ankara Şehir Hastanesi",
        city: "Ankara",
        district: "Çankaya",
        experience: "15 yıl",
        licenseNumber: "T-123456",
        emailVerified: true,
        phoneVerified: false,
        notifications: {
            email: true,
            sms: false,
            push: true,
            shiftReminders: true,
            paymentAlerts: true
        }
    });

    const handleSave = async () => {
        setLoading(true);
        setError("");
        setSuccess("");

        try {
            // Mock API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            setSuccess("Profil bilgileri başarıyla güncellendi");
            setEditMode(false);
        } catch {
            setError("Profil güncellenirken bir hata oluştu");
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setEditMode(false);
        setError("");
        setSuccess("");
    };

    const handleInputChange = (field: string, value: string | boolean) => {
        setProfileData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleNotificationChange = (field: string, value: boolean) => {
        setProfileData(prev => ({
            ...prev,
            notifications: {
                ...prev.notifications,
                [field]: value
            }
        }));
    };

    const sendVerificationEmail = () => {
        // Mock email verification
        setSuccess("Doğrulama e-postası gönderildi");
    };

    const sendVerificationSMS = () => {
        // Mock SMS verification
        setSuccess("Doğrulama SMS'i gönderildi");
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
                    <Box sx={{mb: 4}}>
                        <Typography variant="h4" sx={{fontWeight: "bold", mb: 1}}>
                            Profil Bilgileri
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            Kişisel bilgilerinizi görüntüleyin ve düzenleyin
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
                        {/* Profile Card */}
                        <Grid size={{xs: 12, md: 4}}>
                            <Card sx={{position: "sticky", top: 20}}>
                                <CardContent sx={{textAlign: "center", py: 4}}>
                                    <Avatar
                                        sx={{
                                            width: 120,
                                            height: 120,
                                            mx: "auto",
                                            mb: 2,
                                            backgroundColor: "#667eea",
                                            fontSize: "3rem"
                                        }}
                                    >
                                        {profileData.fullName.split(" ").map(n => n[0]).join("")}
                                    </Avatar>

                                    <Typography variant="h5" sx={{fontWeight: "bold", mb: 1}}>
                                        {profileData.fullName}
                                    </Typography>

                                    <Typography variant="body1" color="text.secondary" sx={{mb: 2}}>
                                        {profileData.title} • {profileData.branch}
                                    </Typography>

                                    <Typography variant="body2" color="text.secondary" sx={{mb: 3}}>
                                        {profileData.hospital}
                                    </Typography>

                                    {/* Verification Status */}
                                    <Box sx={{display: "flex", flexDirection: "column", gap: 1, mb: 3}}>
                                        <Box sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            gap: 1
                                        }}>
                                            {profileData.emailVerified ? (
                                                <VerifiedIcon color="success" fontSize="small"/>
                                            ) : (
                                                <WarningIcon color="warning" fontSize="small"/>
                                            )}
                                            <Typography variant="body2">
                                                E-posta {profileData.emailVerified ? "doğrulandı" : "doğrulanmadı"}
                                            </Typography>
                                        </Box>

                                        <Box sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            gap: 1
                                        }}>
                                            {profileData.phoneVerified ? (
                                                <VerifiedIcon color="success" fontSize="small"/>
                                            ) : (
                                                <WarningIcon color="warning" fontSize="small"/>
                                            )}
                                            <Typography variant="body2">
                                                Telefon {profileData.phoneVerified ? "doğrulandı" : "doğrulanmadı"}
                                            </Typography>
                                        </Box>
                                    </Box>

                                    <Button
                                        fullWidth
                                        variant={editMode ? "outlined" : "contained"}
                                        startIcon={editMode ? <CancelIcon/> : <EditIcon/>}
                                        onClick={editMode ? handleCancel : () => setEditMode(true)}
                                        sx={{
                                            mb: 2,
                                            background: editMode ? "transparent" : "linear-gradient(45deg, #667eea, #764ba2)",
                                            "&:hover": {
                                                background: editMode ? "rgba(0,0,0,0.04)" : "linear-gradient(45deg, #5a67d8, #6b46c1)"
                                            }
                                        }}
                                    >
                                        {editMode ? "İptal Et" : "Düzenle"}
                                    </Button>

                                    {editMode && (
                                        <Button
                                            fullWidth
                                            variant="contained"
                                            startIcon={<SaveIcon/>}
                                            onClick={handleSave}
                                            disabled={loading}
                                            sx={{
                                                background: "linear-gradient(45deg, #10b981, #059669)",
                                                "&:hover": {
                                                    background: "linear-gradient(45deg, #059669, #047857)"
                                                }
                                            }}
                                        >
                                            {loading ? "Kaydediliyor..." : "Kaydet"}
                                        </Button>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Profile Details */}
                        <Grid size={{xs: 12, md: 8}}>
                            <Box sx={{display: "flex", flexDirection: "column", gap: 3}}>
                                {/* Personal Information */}
                                <Card>
                                    <CardContent>
                                        <Box sx={{display: "flex", alignItems: "center", mb: 3}}>
                                            <PersonIcon sx={{mr: 2, color: "#667eea"}}/>
                                            <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                                Kişisel Bilgiler
                                            </Typography>
                                        </Box>

                                        <Grid container spacing={3}>
                                            <Grid size={{xs: 12, sm: 6}}>
                                                <TextField
                                                    fullWidth
                                                    label="Ad Soyad"
                                                    value={profileData.fullName}
                                                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                                                    disabled={!editMode}
                                                    variant={editMode ? "outlined" : "filled"}
                                                />
                                            </Grid>
                                            <Grid size={{xs: 12, sm: 6}}>
                                                <TextField
                                                    fullWidth
                                                    label="Unvan"
                                                    value={profileData.title}
                                                    onChange={(e) => handleInputChange("title", e.target.value)}
                                                    disabled={!editMode}
                                                    variant={editMode ? "outlined" : "filled"}
                                                />
                                            </Grid>
                                            <Grid size={{xs: 12, sm: 6}}>
                                                <TextField
                                                    fullWidth
                                                    label="E-posta"
                                                    value={profileData.email}
                                                    onChange={(e) => handleInputChange("email", e.target.value)}
                                                    disabled={!editMode}
                                                    variant={editMode ? "outlined" : "filled"}
                                                    slotProps={{
                                                        input: {
                                                            endAdornment: !profileData.emailVerified && (
                                                                <Button
                                                                    size="small"
                                                                    onClick={sendVerificationEmail}
                                                                    sx={{ml: 1}}
                                                                >
                                                                    Doğrula
                                                                </Button>
                                                            )
                                                        }
                                                    }}
                                                />
                                            </Grid>
                                            <Grid size={{xs: 12, sm: 6}}>
                                                <TextField
                                                    fullWidth
                                                    label="Telefon"
                                                    value={profileData.phone}
                                                    onChange={(e) => handleInputChange("phone", e.target.value)}
                                                    disabled={!editMode}
                                                    variant={editMode ? "outlined" : "filled"}
                                                    slotProps={{
                                                        input: {
                                                            endAdornment: !profileData.phoneVerified && (
                                                                <Button
                                                                    size="small"
                                                                    onClick={sendVerificationSMS}
                                                                    sx={{ml: 1}}
                                                                >
                                                                    Doğrula
                                                                </Button>
                                                            )
                                                        }
                                                    }}
                                                />
                                            </Grid>
                                            <Grid size={{xs: 12, sm: 6}}>
                                                <TextField
                                                    fullWidth
                                                    label="Deneyim"
                                                    value={profileData.experience}
                                                    onChange={(e) => handleInputChange("experience", e.target.value)}
                                                    disabled={!editMode}
                                                    variant={editMode ? "outlined" : "filled"}
                                                />
                                            </Grid>
                                            <Grid size={{xs: 12, sm: 6}}>
                                                <TextField
                                                    fullWidth
                                                    label="Diploma No"
                                                    value={profileData.licenseNumber}
                                                    onChange={(e) => handleInputChange("licenseNumber", e.target.value)}
                                                    disabled={!editMode}
                                                    variant={editMode ? "outlined" : "filled"}
                                                />
                                            </Grid>
                                        </Grid>
                                    </CardContent>
                                </Card>

                                {/* Work Information */}
                                <Card>
                                    <CardContent>
                                        <Box sx={{display: "flex", alignItems: "center", mb: 3}}>
                                            <BusinessIcon sx={{mr: 2, color: "#667eea"}}/>
                                            <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                                Çalışma Bilgileri
                                            </Typography>
                                        </Box>

                                        <Grid container spacing={3}>
                                            <Grid size={{xs: 12, sm: 6}}>
                                                <TextField
                                                    fullWidth
                                                    label="Branş"
                                                    value={profileData.branch}
                                                    onChange={(e) => handleInputChange("branch", e.target.value)}
                                                    disabled={!editMode}
                                                    variant={editMode ? "outlined" : "filled"}
                                                />
                                            </Grid>
                                            <Grid size={{xs: 12, sm: 6}}>
                                                <TextField
                                                    fullWidth
                                                    label="Hastane"
                                                    value={profileData.hospital}
                                                    onChange={(e) => handleInputChange("hospital", e.target.value)}
                                                    disabled={!editMode}
                                                    variant={editMode ? "outlined" : "filled"}
                                                />
                                            </Grid>
                                            <Grid size={{xs: 12, sm: 6}}>
                                                <TextField
                                                    fullWidth
                                                    label="İl"
                                                    value={profileData.city}
                                                    onChange={(e) => handleInputChange("city", e.target.value)}
                                                    disabled={!editMode}
                                                    variant={editMode ? "outlined" : "filled"}
                                                />
                                            </Grid>
                                            <Grid size={{xs: 12, sm: 6}}>
                                                <TextField
                                                    fullWidth
                                                    label="İlçe"
                                                    value={profileData.district}
                                                    onChange={(e) => handleInputChange("district", e.target.value)}
                                                    disabled={!editMode}
                                                    variant={editMode ? "outlined" : "filled"}
                                                />
                                            </Grid>
                                        </Grid>
                                    </CardContent>
                                </Card>

                                {/* Notification Settings */}
                                <Card>
                                    <CardContent>
                                        <Box sx={{display: "flex", alignItems: "center", mb: 3}}>
                                            <NotificationsIcon sx={{mr: 2, color: "#667eea"}}/>
                                            <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                                Bildirim Ayarları
                                            </Typography>
                                        </Box>

                                        <List>
                                            <ListItem>
                                                <ListItemText
                                                    primary="E-posta Bildirimleri"
                                                    secondary="Genel bildirimler e-posta ile gelsin"
                                                />
                                                <FormControlLabel
                                                    control={
                                                        <Switch
                                                            checked={profileData.notifications.email}
                                                            onChange={(e) => handleNotificationChange("email", e.target.checked)}
                                                            disabled={!editMode}
                                                        />
                                                    }
                                                    label=""
                                                />
                                            </ListItem>
                                            <Divider/>
                                            <ListItem>
                                                <ListItemText
                                                    primary="SMS Bildirimleri"
                                                    secondary="Acil bildirimler SMS ile gelsin"
                                                />
                                                <FormControlLabel
                                                    control={
                                                        <Switch
                                                            checked={profileData.notifications.sms}
                                                            onChange={(e) => handleNotificationChange("sms", e.target.checked)}
                                                            disabled={!editMode}
                                                        />
                                                    }
                                                    label=""
                                                />
                                            </ListItem>
                                            <Divider/>
                                            <ListItem>
                                                <ListItemText
                                                    primary="Push Bildirimleri"
                                                    secondary="Tarayıcı bildirimleri aktif olsun"
                                                />
                                                <FormControlLabel
                                                    control={
                                                        <Switch
                                                            checked={profileData.notifications.push}
                                                            onChange={(e) => handleNotificationChange("push", e.target.checked)}
                                                            disabled={!editMode}
                                                        />
                                                    }
                                                    label=""
                                                />
                                            </ListItem>
                                            <Divider/>
                                            <ListItem>
                                                <ListItemText
                                                    primary="Vardiya Hatırlatıcıları"
                                                    secondary="Vardiya öncesi hatırlatma bildirimler"
                                                />
                                                <FormControlLabel
                                                    control={
                                                        <Switch
                                                            checked={profileData.notifications.shiftReminders}
                                                            onChange={(e) => handleNotificationChange("shiftReminders", e.target.checked)}
                                                            disabled={!editMode}
                                                        />
                                                    }
                                                    label=""
                                                />
                                            </ListItem>
                                            <Divider/>
                                            <ListItem>
                                                <ListItemText
                                                    primary="Ödeme Bildirimleri"
                                                    secondary="Maaş ve ödeme bildirimler"
                                                />
                                                <FormControlLabel
                                                    control={
                                                        <Switch
                                                            checked={profileData.notifications.paymentAlerts}
                                                            onChange={(e) => handleNotificationChange("paymentAlerts", e.target.checked)}
                                                            disabled={!editMode}
                                                        />
                                                    }
                                                    label=""
                                                />
                                            </ListItem>
                                        </List>
                                    </CardContent>
                                </Card>
                            </Box>
                        </Grid>
                    </Grid>
                </motion.div>
            </Container>
            <Footer/>
        </>
    );
};

export default Profile;
