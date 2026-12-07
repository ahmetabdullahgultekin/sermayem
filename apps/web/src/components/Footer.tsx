import React from 'react';
import Box from "@mui/material/Box";
import {Fade} from "@mui/material";

/**
 * Footer componenti: Sayfa altında telif hakkı ve site bilgilerini gösteren modern footer.
 * Fade-in animasyonu ile güzelleştirildi.
 */
const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <Fade in={true} timeout={1200}>
            <Box
                component="footer"
                sx={{
                    bgcolor: "linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)",
                    color: "#757575",
                    textAlign: "center",
                    py: 3,
                    mt: 8,
                    fontSize: {xs: 12, sm: 14},
                    width: "100%",
                    borderTop: "1px solid #e0e0e0",
                    transition: "all 0.3s ease-in-out",
                    '&:hover': {
                        bgcolor: "#eeeeee",
                        transform: "translateY(-2px)",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                    }
                }}
            >
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-section">
                            <h3 className="footer-title">Sermaye</h3>
                            <p className="footer-description">
                                Profesyonel vardiya planlaması, grup yönetimi ve kazanç takibi uygulaması.
                                Modern teknoloji ve güvenli altyapı ile işinizi kolaylaştırıyoruz.
                            </p>
                        </div>

                        <div className="footer-section">
                            <h4 className="footer-subtitle">Özellikler</h4>
                            <ul className="footer-links">
                                <li><a href="/dashboard">Dashboard</a></li>
                                <li><a href="/shift-selection">Vardiya Seçimi</a></li>
                                <li><a href="/statistics">İstatistikler</a></li>
                                <li><a href="/group-overview">Grup Yönetimi</a></li>
                                <li><a href="/profile">Profil</a></li>
                            </ul>
                        </div>

                        <div className="footer-section">
                            <h4 className="footer-subtitle">Destek</h4>
                            <ul className="footer-links">
                                <li><a href="mailto:info@rollingcatsoftware.com">Teknik Destek</a></li>
                                <li><a href="https://rollingcatsoftware.com/contact">İletişim</a></li>
                                <li><a href="https://rollingcatsoftware.com/privacy">Gizlilik Politikası</a></li>
                                <li><a href="https://rollingcatsoftware.com/terms">Kullanım Şartları</a></li>
                            </ul>
                        </div>

                        <div className="footer-section">
                            <h4 className="footer-subtitle">Rolling Cat Software</h4>
                            <p className="footer-company">
                                Profesyonel web ve mobil yazılım çözümleri.
                                Modern teknolojiler ile güvenli, ölçeklenebilir uygulamalar geliştiriyoruz.
                            </p>
                            <div className="footer-social">
                                <a href="https://rollingcatsoftware.com" target="_blank" rel="noopener noreferrer">
                                    🌐 Website
                                </a>
                                <a href="mailto:info@rollingcatsoftware.com">
                                    📧 E-posta
                                </a>
                                <a href="https://github.com/rollingcatsoftware" target="_blank"
                                   rel="noopener noreferrer">
                                    🐱 GitHub
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p>
                            © {currentYear} <strong>Rolling Cat Software</strong>. Tüm hakları saklıdır.
                        </p>
                        <p className="footer-version">
                            Sermaye v1.0.0 - Profesyonel Vardiya Yönetimi Çözümü
                        </p>
                        <p className="footer-tech">
                            React • TypeScript • Firebase • Modern Web Technologies
                        </p>
                    </div>
                </div>
            </Box>
        </Fade>
    );
};

export default Footer;