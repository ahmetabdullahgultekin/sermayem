import React, {useState} from "react";
import {
    Alert,
    Box,
    Button,
    Container,
    Divider,
    IconButton,
    InputAdornment,
    Link,
    Paper,
    TextField,
    Typography
} from "@mui/material";
import {motion} from "framer-motion";
import {useNavigate} from "react-router-dom";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import GoogleIcon from "@mui/icons-material/Google";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import EmailIcon from "@mui/icons-material/Email";
import {loginWithEmail, loginWithGoogle} from "../firebase/auth";
import type {AuthError} from "firebase/auth";
import "./Login.css";

const Login: React.FC = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const getErrorMessage = (errorCode: string) => {
        switch (errorCode) {
            case 'auth/user-not-found':
                return 'Bu e-posta adresi ile kayıtlı kullanıcı bulunamadı';
            case 'auth/wrong-password':
                return 'Şifre hatalı';
            case 'auth/invalid-email':
                return 'Geçersiz e-posta adresi';
            case 'auth/user-disabled':
                return 'Bu hesap devre dışı bırakılmış';
            case 'auth/too-many-requests':
                return 'Çok fazla başarısız giriş denemesi. Lütfen daha sonra tekrar deneyin';
            case 'auth/network-request-failed':
                return 'Bağlantı hatası. İnternet bağlantınızı kontrol edin';
            case 'auth/invalid-credential':
                return 'E-posta veya şifre hatalı';
            default:
                return 'Giriş yapılırken bir hata oluştu';
        }
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const user = await loginWithEmail(email, password);
            if (user) {
                navigate("/dashboard");
            } else {
                setError("E-posta veya şifre hatalı");
            }
        } catch (error: unknown) {
            const authError = error as AuthError;
            console.error("Login error:", authError);
            setError(getErrorMessage(authError.code));
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setLoading(true);
        setError("");

        try {
            const user = await loginWithGoogle();
            if (user) {
                navigate("/dashboard");
            } else {
                setError("Google ile giriş yapılırken bir hata oluştu");
            }
        } catch (error: unknown) {
            const authError = error as AuthError;
            console.error("Google login error:", authError);
            setError(getErrorMessage(authError.code));
        } finally {
            setLoading(false);
        }
    };

    const containerVariants = {
        hidden: {opacity: 0, y: 50},
        visible: {
            opacity: 1,
            y: 0,
            transition: {duration: 0.8, ease: "easeOut" as const}
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: 2
            }}
        >
            <Container maxWidth="sm">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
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
                        {/* Logo ve Başlık */}
                        <Box sx={{textAlign: "center", mb: 4}}>
                            <Box
                                sx={{
                                    width: 80,
                                    height: 80,
                                    mx: "auto",
                                    mb: 2,
                                    background: "linear-gradient(45deg, #667eea, #764ba2)",
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                }}
                            >
                                <LocalHospitalIcon sx={{fontSize: 40, color: "white"}}/>
                            </Box>
                            <Typography
                                variant="h4"
                                sx={{
                                    fontWeight: "bold",
                                    color: "#333",
                                    mb: 1
                                }}
                            >
                                Sermayem
                            </Typography>
                            <Typography variant="body1" color="text.secondary">
                                Hastane Döner Sermaye Yönetim Sistemi
                            </Typography>
                        </Box>

                        {error && (
                            <Alert severity="error" sx={{mb: 3}}>
                                {error}
                            </Alert>
                        )}

                        {/* Login Form */}
                        <form onSubmit={handleLogin}>
                            <TextField
                                fullWidth
                                label="E-posta Adresi"
                                variant="outlined"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                sx={{mb: 3}}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <EmailIcon color="action"/>
                                        </InputAdornment>
                                    )
                                }}
                                required
                            />

                            <TextField
                                fullWidth
                                label="Şifre"
                                variant="outlined"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                sx={{mb: 2}}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() => setShowPassword(!showPassword)}
                                                edge="end"
                                            >
                                                {showPassword ? <VisibilityOffIcon/> : <VisibilityIcon/>}
                                            </IconButton>
                                        </InputAdornment>
                                    )
                                }}
                                required
                            />

                            <Box sx={{textAlign: "right", mb: 3}}>
                                <Link
                                    href="#"
                                    variant="body2"
                                    sx={{color: "#667eea", textDecoration: "none"}}
                                >
                                    Şifremi Unuttum
                                </Link>
                            </Box>

                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                size="large"
                                disabled={loading}
                                sx={{
                                    mb: 3,
                                    py: 1.5,
                                    background: "linear-gradient(45deg, #667eea, #764ba2)",
                                    "&:hover": {
                                        background: "linear-gradient(45deg, #5a67d8, #6b46c1)"
                                    }
                                }}
                            >
                                {loading ? "Giriş Yapılıyor..." : "Giriş Yap"}
                            </Button>
                        </form>

                        <Divider sx={{my: 3}}>
                            <Typography variant="body2" color="text.secondary">
                                veya
                            </Typography>
                        </Divider>

                        {/* Google Login */}
                        <Button
                            fullWidth
                            variant="outlined"
                            size="large"
                            startIcon={<GoogleIcon/>}
                            onClick={handleGoogleLogin}
                            disabled={loading}
                            sx={{
                                mb: 3,
                                py: 1.5,
                                borderColor: "#db4437",
                                color: "#db4437",
                                "&:hover": {
                                    borderColor: "#c23321",
                                    backgroundColor: "rgba(219, 68, 55, 0.04)"
                                }
                            }}
                        >
                            Google ile Giriş Yap
                        </Button>

                        {/* Register Link */}
                        <Box sx={{textAlign: "center", mt: 3}}>
                            <Typography variant="body2" color="text.secondary">
                                Hesabınız yok mu?{" "}
                                <Link
                                    href="/register"
                                    sx={{
                                        color: "#667eea",
                                        textDecoration: "none",
                                        fontWeight: "medium"
                                    }}
                                >
                                    Kayıt Ol
                                </Link>
                            </Typography>
                        </Box>
                    </Paper>
                </motion.div>
            </Container>
        </Box>
    );
};

export default Login;
