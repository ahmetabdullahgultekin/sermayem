import React, {useEffect, useState} from "react";
import {
    Alert,
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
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
import PersonIcon from "@mui/icons-material/Person";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import NotificationsIcon from "@mui/icons-material/Notifications";
import BusinessIcon from "@mui/icons-material/Business";
import VerifiedIcon from "@mui/icons-material/Verified";
import WarningIcon from "@mui/icons-material/Warning";
import EmailIcon from "@mui/icons-material/Email";
import {useAuth} from "../hooks/useAuth";
import {updateUser} from "../services/user.service";
import {sendEmailVerification} from "firebase/auth";
import type {User} from "../types/user";
import type {Title} from "../types/enums";
import "./Profile.css";

const Profile: React.FC = () => {
    const {user, userProfile} = useAuth();
    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(false);
    const [verificationLoading, setVerificationLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [profileData, setProfileData] = useState<Partial<User>>({});
    const [notificationSettings, setNotificationSettings] = useState({
        email: true,
        sms: false,
        push: true,
        shiftReminders: true,
        paymentAlerts: true
    });

    // Data loading state
    const isDataLoading = !userProfile;
    const hasUnsavedChanges = JSON.stringify(profileData) !== JSON.stringify({
        fullName: userProfile?.fullName || "",
        title: userProfile?.title,
        email: userProfile?.email || "",
        phoneNumber: userProfile?.phoneNumber || "",
        department: userProfile?.department || "",
        hospital: userProfile?.hospital || "",
        city: userProfile?.city || "",
        district: userProfile?.district || "",
        showTitlePublicly: userProfile?.showTitlePublicly ?? true,
        emailVerified: userProfile?.emailVerified ?? false,
    });

    // Initialize profile data when userProfile loads
    useEffect(() => {
        if (userProfile) {
            setProfileData({
                fullName: userProfile.fullName || "",
                title: userProfile.title,
                email: userProfile.email || "",
                phoneNumber: userProfile.phoneNumber || "",
                department: userProfile.department || "",
                hospital: userProfile.hospital || "",
                city: userProfile.city || "",
                district: userProfile.district || "",
                showTitlePublicly: userProfile.showTitlePublicly ?? true,
                emailVerified: userProfile.emailVerified ?? false,
            });
        }
    }, [userProfile?.id]); // userProfile yerine userProfile?.id kullanıyorum

    const handleInputChange = (field: keyof User, value: string | boolean | Title) => {
        setProfileData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleNotificationChange = (field: string, value: boolean) => {
        setNotificationSettings(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSave = async () => {
        if (!user || !userProfile) return;

        setLoading(true);
        setError("");
        setSuccess("");

        try {
            // Filter out undefined/null values
            const updatedData = Object.fromEntries(
                Object.entries(profileData).filter(([, value]) => value !== undefined && value !== null)
            );

            await updateUser(user.uid, updatedData);
            setSuccess("Profil başarıyla güncellendi!");
            setEditMode(false);
        } catch (error: unknown) {
            console.error("Profile update error:", error);
            const errorMessage = error instanceof Error ? error.message : "Profil güncellenirken bir hata oluştu";
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        if (userProfile) {
            setProfileData({
                fullName: userProfile.fullName || "",
                title: userProfile.title,
                email: userProfile.email || "",
                phoneNumber: userProfile.phoneNumber || "",
                department: userProfile.department || "",
                hospital: userProfile.hospital || "",
                city: userProfile.city || "",
                district: userProfile.district || "",
                showTitlePublicly: userProfile.showTitlePublicly ?? true,
                emailVerified: userProfile.emailVerified ?? false,
            });
        }
        setEditMode(false);
        setError("");
        setSuccess("");
    };

    const handleSendEmailVerification = async () => {
        if (!user) return;

        setVerificationLoading(true);
        setError("");

        try {
            await sendEmailVerification(user);
            setSuccess("E-posta doğrulama bağlantısı gönderildi! E-postanızı kontrol edin.");
        } catch (error: unknown) {
            console.error("Email verification error:", error);
            const errorMessage = error instanceof Error ? error.message : "E-posta doğrulama gönderilirken hata oluştu";
            setError(errorMessage);
        } finally {
            setVerificationLoading(false);
        }
    };

    // Check if we should show unsaved changes warning
    //const showUnsavedWarning = hasUnsavedChanges && editMode;

    // Loading state
    if (!user) {
        return (
            <Container maxWidth="lg" sx={{py: 4, textAlign: 'center'}}>
                <Typography>Lütfen giriş yapın...</Typography>
            </Container>
        );
    }

    if (isDataLoading) {
        return (
            <Container maxWidth="lg" sx={{py: 4, textAlign: 'center'}}>
                <CircularProgress/>
                <Typography sx={{mt: 2}}>Profil bilgileri yükleniyor...</Typography>
            </Container>
        );
    }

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
                                    {(profileData.fullName || "U").split(" ").map(n => n[0]).join("")}
                                </Avatar>

                                <Typography variant="h5" sx={{fontWeight: "bold", mb: 1}}>
                                    {profileData.fullName || "Kullanıcı"}
                                </Typography>

                                <Typography variant="body1" color="text.secondary" sx={{mb: 2}}>
                                    {profileData.title || "Unvan"} • {profileData.department || "Bölüm"}
                                </Typography>

                                <Typography variant="body2" color="text.secondary" sx={{mb: 3}}>
                                    {profileData.hospital || "Hastane"}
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
                                                        endAdornment: !profileData.emailVerified && editMode && (
                                                            <Button
                                                                size="small"
                                                                onClick={handleSendEmailVerification}
                                                                disabled={verificationLoading}
                                                                startIcon={verificationLoading ?
                                                                    <CircularProgress size={16}/> : <EmailIcon/>}
                                                                sx={{ml: 1}}
                                                            >
                                                                {verificationLoading ? "Gönderiliyor..." : "Doğrula"}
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
                                                value={profileData.phoneNumber || ""}
                                                onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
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
                                                value={profileData.department}
                                                onChange={(e) => handleInputChange("department", e.target.value)}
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
                                                        checked={notificationSettings.email}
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
                                                        checked={notificationSettings.sms}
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
                                                        checked={notificationSettings.push}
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
                                                        checked={notificationSettings.shiftReminders}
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
                                                        checked={notificationSettings.paymentAlerts}
                                                        onChange={(e) => handleNotificationChange("paymentAlerts", e.target.checked)}
                                                        disabled={!editMode}
                                                    />
                                                }
                                                label=""
                                            />
                                        </ListItem>
                                        <Divider/>
                                        <ListItem>
                                            <ListItemText
                                                primary="Unvan Görünürlüğü"
                                                secondary="Unvanımı diğer kullanıcılara göster"
                                            />
                                            <FormControlLabel
                                                control={
                                                    <Switch
                                                        checked={profileData.showTitlePublicly}
                                                        onChange={(e) => handleInputChange("showTitlePublicly", e.target.checked)}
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
    );
};

export default Profile;
