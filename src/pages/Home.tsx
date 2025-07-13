import React, {useEffect, useState} from "react";
import {Avatar, Box, Button, Card, CardContent, Container, Typography} from "@mui/material";
import Grid from '@mui/material/Grid'; // Updated Grid v2 import
import {motion} from "framer-motion";
import {Link} from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HomeIcon from "@mui/icons-material/Home";
import GroupIcon from "@mui/icons-material/Group";
import PaymentIcon from "@mui/icons-material/Payment";
import AssessmentIcon from "@mui/icons-material/Assessment";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SecurityIcon from "@mui/icons-material/Security";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import "./Home.css";

/**
 * Modern ve etkileyici Home componenti
 * Glassmorphism hero section, feature kartları ve CTA'lar ile
 */
const Home: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const containerVariants = {
        hidden: {opacity: 0},
        visible: {
            opacity: 1,
            transition: {
                duration: 0.8,
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: {y: 30, opacity: 0},
        visible: {
            y: 0,
            opacity: 1,
            transition: {duration: 0.6}
        }
    };

    const features = [
        {
            icon: <GroupIcon sx={{fontSize: 40}}/>,
            title: "Grup Yönetimi",
            description: "Kolayca grup oluşturun, üyeler ekleyin ve yönetin.",
            color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        },
        {
            icon: <PaymentIcon sx={{fontSize: 40}}/>,
            title: "Ödeme Takibi",
            description: "Tüm ödemelerinizi ve aidatlarınızı takip edin.",
            color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
        },
        {
            icon: <AssessmentIcon sx={{fontSize: 40}}/>,
            title: "Detaylı Raporlar",
            description: "Finansal durumunuzu analiz edin ve raporlar alın.",
            color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
        },
        {
            icon: <NotificationsIcon sx={{fontSize: 40}}/>,
            title: "Anlık Bildirimler",
            description: "Önemli gelişmelerden anında haberdar olun.",
            color: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
        },
        {
            icon: <SecurityIcon sx={{fontSize: 40}}/>,
            title: "Güvenli Altyapı",
            description: "Verileriniz Firebase ile güvenli şekilde korunur.",
            color: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
        },
        {
            icon: <TrendingUpIcon sx={{fontSize: 40}}/>,
            title: "Büyüme Analizi",
            description: "Sermayenizin büyümesini görsel grafiklerle takip edin.",
            color: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)"
        }
    ];

    return (
        <>
            <Navbar/>

            {/* Hero Section - Glassmorphism */}
            <Box
                sx={{
                    minHeight: '100vh',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
                        animation: 'float 8s ease-in-out infinite'
                    }
                }}
            >
                <Container maxWidth="lg">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate={isVisible ? "visible" : "hidden"}
                    >
                        {/* Hero Content */}
                        <motion.div variants={itemVariants}>
                            <Box
                                sx={{
                                    background: 'rgba(255, 255, 255, 0.15)',
                                    backdropFilter: 'blur(20px)',
                                    borderRadius: 4,
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                                    p: {xs: 4, md: 6},
                                    textAlign: 'center',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    '&::before': {
                                        content: '""',
                                        position: 'absolute',
                                        top: 0,
                                        left: '-100%',
                                        width: '100%',
                                        height: '100%',
                                        background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent)',
                                        animation: 'shimmer 4s infinite'
                                    }
                                }}
                            >
                                {/* Logo ve başlık */}
                                <motion.div
                                    whileHover={{scale: 1.05}}
                                    whileTap={{scale: 0.95}}
                                >
                                    <Avatar
                                        sx={{
                                            width: 100,
                                            height: 100,
                                            mx: 'auto',
                                            mb: 3,
                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)'
                                        }}
                                    >
                                        <HomeIcon sx={{fontSize: 50, color: 'white'}}/>
                                    </Avatar>
                                </motion.div>

                                <motion.div variants={itemVariants}>
                                    <Typography
                                        variant="h1"
                                        sx={{
                                            color: 'white',
                                            fontWeight: 800,
                                            mb: 2,
                                            fontSize: {xs: '2.5rem', md: '3.5rem'},
                                            textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
                                            background: 'linear-gradient(45deg, #fff 30%, #e3f2fd 90%)',
                                            backgroundClip: 'text',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent'
                                        }}
                                    >
                                        Sermayem
                                    </Typography>
                                </motion.div>

                                <motion.div variants={itemVariants}>
                                    <Typography
                                        variant="h4"
                                        sx={{
                                            color: 'rgba(255, 255, 255, 0.9)',
                                            fontWeight: 300,
                                            mb: 2,
                                            fontSize: {xs: '1.5rem', md: '2rem'}
                                        }}
                                    >
                                        Modern Sermaye Yönetimi
                                    </Typography>
                                </motion.div>

                                <motion.div variants={itemVariants}>
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            color: 'rgba(255, 255, 255, 0.8)',
                                            fontSize: '1.2rem',
                                            mb: 4,
                                            maxWidth: 600,
                                            mx: 'auto',
                                            lineHeight: 1.6
                                        }}
                                    >
                                        Gruplarınızı yönetin, ödemelerinizi takip edin ve finansal durumunuzu
                                        modern bir platform ile kontrol altında tutun.
                                    </Typography>
                                </motion.div>

                                {/* CTA Buttons */}
                                <motion.div variants={itemVariants}>
                                    <Box sx={{display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap'}}>
                                        <Button
                                            component={Link}
                                            to="/register"
                                            size="large"
                                            startIcon={<PersonAddIcon/>}
                                            sx={{
                                                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                                color: 'white',
                                                px: 4,
                                                py: 1.5,
                                                borderRadius: 3,
                                                fontSize: '1.1rem',
                                                fontWeight: 600,
                                                textTransform: 'none',
                                                boxShadow: '0 6px 20px rgba(0, 0, 0, 0.2)',
                                                '&:hover': {
                                                    background: 'linear-gradient(135deg, #43a4fe 0%, #00e8fe 100%)',
                                                    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)',
                                                    transform: 'translateY(-2px)'
                                                },
                                                transition: 'all 0.3s ease'
                                            }}
                                        >
                                            Hemen Başlayın
                                        </Button>

                                        <Button
                                            component={Link}
                                            to="/login"
                                            size="large"
                                            startIcon={<LoginIcon/>}
                                            sx={{
                                                background: 'rgba(255, 255, 255, 0.2)',
                                                color: 'white',
                                                px: 4,
                                                py: 1.5,
                                                borderRadius: 3,
                                                fontSize: '1.1rem',
                                                fontWeight: 600,
                                                textTransform: 'none',
                                                border: '1px solid rgba(255, 255, 255, 0.3)',
                                                backdropFilter: 'blur(10px)',
                                                '&:hover': {
                                                    background: 'rgba(255, 255, 255, 0.3)',
                                                    transform: 'translateY(-2px)'
                                                },
                                                transition: 'all 0.3s ease'
                                            }}
                                        >
                                            Giriş Yap
                                        </Button>
                                    </Box>
                                </motion.div>

                                {/* Stats */}
                                <motion.div variants={itemVariants}>
                                    <Box sx={{
                                        mt: 6,
                                        display: 'flex',
                                        justifyContent: 'center',
                                        gap: 4,
                                        flexWrap: 'wrap'
                                    }}>
                                        {[
                                            {label: 'Aktif Kullanıcı', value: '1000+'},
                                            {label: 'Grup Sayısı', value: '500+'},
                                            {label: 'Toplam İşlem', value: '10K+'}
                                        ].map((stat, index) => (
                                            <Box key={index} sx={{textAlign: 'center'}}>
                                                <Typography
                                                    variant="h4"
                                                    sx={{
                                                        color: 'white',
                                                        fontWeight: 700,
                                                        textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)'
                                                    }}
                                                >
                                                    {stat.value}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        color: 'rgba(255, 255, 255, 0.7)',
                                                        textTransform: 'uppercase',
                                                        letterSpacing: 1
                                                    }}
                                                >
                                                    {stat.label}
                                                </Typography>
                                            </Box>
                                        ))}
                                    </Box>
                                </motion.div>
                            </Box>
                        </motion.div>
                    </motion.div>
                </Container>
            </Box>

            {/* Features Section */}
            <Box sx={{py: 8, background: 'linear-gradient(180deg, #f8f9fa 0%, #fff 100%)'}}>
                <Container maxWidth="lg">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{once: true}}
                    >
                        <motion.div variants={itemVariants}>
                            <Typography
                                variant="h3"
                                sx={{
                                    textAlign: 'center',
                                    mb: 2,
                                    fontWeight: 700,
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    backgroundClip: 'text',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent'
                                }}
                            >
                                Özellikler
                            </Typography>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <Typography
                                variant="body1"
                                sx={{
                                    textAlign: 'center',
                                    mb: 6,
                                    color: 'text.secondary',
                                    fontSize: '1.1rem',
                                    maxWidth: 600,
                                    mx: 'auto'
                                }}
                            >
                                Sermaye yönetiminizi kolaylaştıran güçlü araçlar ve özellikler
                            </Typography>
                        </motion.div>

                        <Grid container spacing={4}>
                            {features.map((feature, index) => (
                                <Grid size={{xs: 12, md: 6, lg: 4}} key={index}>
                                    <motion.div variants={itemVariants}>
                                        <Card
                                            sx={{
                                                height: '100%',
                                                background: 'rgba(255, 255, 255, 0.8)',
                                                backdropFilter: 'blur(10px)',
                                                border: '1px solid rgba(255, 255, 255, 0.3)',
                                                borderRadius: 3,
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    transform: 'translateY(-8px)',
                                                    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
                                                    background: 'rgba(255, 255, 255, 0.95)'
                                                }
                                            }}
                                        >
                                            <CardContent sx={{p: 4, textAlign: 'center'}}>
                                                <Avatar
                                                    sx={{
                                                        width: 80,
                                                        height: 80,
                                                        mx: 'auto',
                                                        mb: 2,
                                                        background: feature.color,
                                                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
                                                    }}
                                                >
                                                    {feature.icon}
                                                </Avatar>
                                                <Typography
                                                    variant="h6"
                                                    sx={{
                                                        mb: 2,
                                                        fontWeight: 600,
                                                        color: 'text.primary'
                                                    }}
                                                >
                                                    {feature.title}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        color: 'text.secondary',
                                                        lineHeight: 1.6
                                                    }}
                                                >
                                                    {feature.description}
                                                </Typography>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                </Grid>
                            ))}
                        </Grid>
                    </motion.div>
                </Container>
            </Box>

            {/* CTA Section */}
            <Box
                sx={{
                    py: 8,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
                        animation: 'float 6s ease-in-out infinite reverse'
                    }
                }}
            >
                <Container maxWidth="md">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{once: true}}
                    >
                        <Box
                            sx={{
                                textAlign: 'center',
                                background: 'rgba(255, 255, 255, 0.1)',
                                backdropFilter: 'blur(20px)',
                                borderRadius: 4,
                                p: 6,
                                border: '1px solid rgba(255, 255, 255, 0.2)'
                            }}
                        >
                            <motion.div variants={itemVariants}>
                                <Typography
                                    variant="h3"
                                    sx={{
                                        color: 'white',
                                        fontWeight: 700,
                                        mb: 2,
                                        textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)'
                                    }}
                                >
                                    Başlamaya Hazır mısınız?
                                </Typography>
                            </motion.div>

                            <motion.div variants={itemVariants}>
                                <Typography
                                    variant="body1"
                                    sx={{
                                        color: 'rgba(255, 255, 255, 0.9)',
                                        mb: 4,
                                        fontSize: '1.1rem'
                                    }}
                                >
                                    Hemen kaydolun ve sermaye yönetiminizi bir üst seviyeye taşıyın.
                                </Typography>
                            </motion.div>

                            <motion.div variants={itemVariants}>
                                <Button
                                    component={Link}
                                    to="/register"
                                    size="large"
                                    endIcon={<ArrowForwardIcon/>}
                                    sx={{
                                        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                        color: 'white',
                                        px: 6,
                                        py: 2,
                                        borderRadius: 3,
                                        fontSize: '1.2rem',
                                        fontWeight: 600,
                                        textTransform: 'none',
                                        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.3)',
                                        '&:hover': {
                                            background: 'linear-gradient(135deg, #43a4fe 0%, #00e8fe 100%)',
                                            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.4)',
                                            transform: 'translateY(-3px)'
                                        },
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    Ücretsiz Hesap Oluştur
                                </Button>
                            </motion.div>
                        </Box>
                    </motion.div>
                </Container>
            </Box>

            <Footer/>
        </>
    );
};

export default Home;
