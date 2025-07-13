import React, {useState} from "react";
import {
    Alert,
    Avatar,
    Badge,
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
    FormControl,
    Grid,
    IconButton,
    InputLabel,
    MenuItem,
    Select,
    Typography
} from "@mui/material";
import {motion} from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CampaignIcon from "@mui/icons-material/Campaign";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import InfoIcon from "@mui/icons-material/Info";
import WarningIcon from "@mui/icons-material/Warning";
import AnnouncementIcon from "@mui/icons-material/Announcement";
import VisibilityIcon from "@mui/icons-material/Visibility";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import ShareIcon from "@mui/icons-material/Share";
import ScheduleIcon from "@mui/icons-material/Schedule";

interface Announcement {
    id: number;
    title: string;
    content: string;
    author: string;
    authorRole: string;
    department: string;
    priority: string;
    type: string;
    createdAt: string;
    updatedAt: string;
    expiresAt: string | null;
    isUrgent: boolean;
    isPublic: boolean;
    attachments: string[];
    views: number;
    tags: string[];
}

const AnnouncementsPage: React.FC = () => {
    const [filterType, setFilterType] = useState("all");
    const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
    const [detailDialogOpen, setDetailDialogOpen] = useState(false);
    const [bookmarkedItems, setBookmarkedItems] = useState<number[]>([2, 5]);

    const announcements = [
        {
            id: 1,
            title: "Yeni Döner Sermaye Düzenlemeleri Hakkında",
            content: "Sağlık Bakanlığı'nın yeni döner sermaye düzenlemeleri 1 Ağustos'tan itibaren yürürlüğe girecektir. Tüm doktor arkadaşlarımızın bilgi toplantısına katılması zorunludur.",
            author: "Prof. Dr. Mehmet Başhekim",
            authorRole: "Başhekim",
            department: "Genel",
            priority: "high",
            type: "regulation",
            createdAt: "2024-07-15T10:30:00",
            updatedAt: "2024-07-15T10:30:00",
            expiresAt: "2024-08-15T23:59:59",
            isUrgent: true,
            isPublic: true,
            attachments: ["doner_sermaye_yonetmeligi.pdf"],
            views: 45,
            tags: ["düzenleme", "zorunlu", "toplantı"]
        },
        {
            id: 2,
            title: "Ağustos Ayı Vardiya Planlaması",
            content: "Ağustos ayı vardiya planlaması başlamıştır. Tercihlerinizi 20 Temmuz'a kadar sisteme girmeniz gerekmektedir. Geç başvurular değerlendirilemeyecektir.",
            author: "Dr. Ayşe Kaya",
            authorRole: "Şef Yardımcısı",
            department: "Kardiyoloji",
            priority: "medium",
            type: "schedule",
            createdAt: "2024-07-14T14:20:00",
            updatedAt: "2024-07-14T14:20:00",
            expiresAt: "2024-07-20T23:59:59",
            isUrgent: false,
            isPublic: false,
            attachments: [],
            views: 32,
            tags: ["vardiya", "planlama", "son tarih"]
        },
        {
            id: 3,
            title: "Hastane Bilgi Sistemi Güncellemesi",
            content: "Hastane bilgi sistemi bakım çalışmaları nedeniyle 18 Temmuz Perşembe günü saat 02:00-06:00 arası hizmet veremeyecektir. Bu sürede acil durumlar için manuel kayıt tutulacaktır.",
            author: "Bilgi İşlem Departmanı",
            authorRole: "Sistem Yöneticisi",
            department: "Teknik",
            priority: "high",
            type: "maintenance",
            createdAt: "2024-07-13T16:45:00",
            updatedAt: "2024-07-13T16:45:00",
            expiresAt: "2024-07-18T06:00:00",
            isUrgent: true,
            isPublic: true,
            attachments: ["sistem_bakim_rehberi.pdf"],
            views: 67,
            tags: ["sistem", "bakım", "kesinti"]
        },
        {
            id: 4,
            title: "Eğitim Semineri: Yeni Kardiyoloji Teknikleri",
            content: "25 Temmuz Perşembe günü saat 14:00'te Konferans Salonu'nda 'Modern Kardiyoloji Teknikleri' konulu eğitim semineri düzenlenecektir. Katılım isteğe bağlıdır.",
            author: "Prof. Dr. Ali Çetin",
            authorRole: "Eğitim Koordinatörü",
            department: "Kardiyoloji",
            priority: "low",
            type: "education",
            createdAt: "2024-07-12T11:15:00",
            updatedAt: "2024-07-12T11:15:00",
            expiresAt: "2024-07-25T14:00:00",
            isUrgent: false,
            isPublic: false,
            attachments: ["seminer_programi.pdf"],
            views: 28,
            tags: ["eğitim", "seminer", "isteğe bağlı"]
        },
        {
            id: 5,
            title: "Hafta Sonu Nöbet Değişiklikleri",
            content: "Bayram nedeniyle hafta sonu nöbet programında değişiklikler yapılmıştır. Yeni programa göre görev dağılımı aşağıdaki gibidir. Lütfen kendi görevinizi kontrol ediniz.",
            author: "Dr. Fatma Demir",
            authorRole: "Nöbet Koordinatörü",
            department: "Kardiyoloji",
            priority: "medium",
            type: "schedule",
            createdAt: "2024-07-11T09:30:00",
            updatedAt: "2024-07-13T15:20:00",
            expiresAt: "2024-07-21T23:59:59",
            isUrgent: false,
            isPublic: false,
            attachments: ["hafta_sonu_nobet_programi.xlsx"],
            views: 41,
            tags: ["nöbet", "hafta sonu", "değişiklik"]
        },
        {
            id: 6,
            title: "Hasta Güvenliği Uyarısı",
            content: "Son dönemde yaşanan hasta güvenliği olayları nedeniyle tüm personelin dikkatine: Hasta kimlik doğrulama protokollerinin eksiksiz uygulanması hayati önemdedir.",
            author: "Prof. Dr. Mehmet Başhekim",
            authorRole: "Başhekim",
            department: "Genel",
            priority: "high",
            type: "safety",
            createdAt: "2024-07-10T08:45:00",
            updatedAt: "2024-07-10T08:45:00",
            expiresAt: null,
            isUrgent: true,
            isPublic: true,
            attachments: ["hasta_guvenlik_protokolu.pdf"],
            views: 89,
            tags: ["güvenlik", "protokol", "zorunlu"]
        }
    ];

    const getTypeIcon = (type: string) => {
        switch (type) {
            case "regulation":
                return <AnnouncementIcon sx={{color: "#ef4444"}}/>;
            case "schedule":
                return <ScheduleIcon sx={{color: "#667eea"}}/>;
            case "maintenance":
                return <WarningIcon sx={{color: "#f59e0b"}}/>;
            case "education":
                return <InfoIcon sx={{color: "#10b981"}}/>;
            case "safety":
                return <PriorityHighIcon sx={{color: "#ef4444"}}/>;
            default:
                return <CampaignIcon sx={{color: "#6b7280"}}/>;
        }
    };

    const getTypeLabel = (type: string) => {
        switch (type) {
            case "regulation":
                return "Düzenleme";
            case "schedule":
                return "Program";
            case "maintenance":
                return "Bakım";
            case "education":
                return "Eğitim";
            case "safety":
                return "Güvenlik";
            default:
                return "Genel";
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "high":
                return "#ef4444";
            case "medium":
                return "#f59e0b";
            case "low":
                return "#10b981";
            default:
                return "#6b7280";
        }
    };

    const filteredAnnouncements = announcements.filter(announcement => {
        if (filterType === "all") return true;
        if (filterType === "urgent") return announcement.isUrgent;
        if (filterType === "bookmarked") return bookmarkedItems.includes(announcement.id);
        return announcement.type === filterType;
    });

    const handleBookmark = (id: number) => {
        setBookmarkedItems(prev =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        );
    };

    const handleViewDetails = (announcement: Announcement) => {
        setSelectedAnnouncement(announcement);
        setDetailDialogOpen(true);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('tr-TR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const urgentCount = announcements.filter(a => a.isUrgent).length;
    const activeCount = announcements.filter(a => !a.expiresAt || new Date(a.expiresAt) > new Date()).length;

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
                    <Box sx={{mb: 4, display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                        <Box>
                            <Typography variant="h4" sx={{fontWeight: "bold", mb: 1}}>
                                Duyurular
                            </Typography>
                            <Typography variant="body1" color="text.secondary">
                                Başhekim ve koordinatörlerden gelen önemli duyurular
                            </Typography>
                        </Box>
                        <Badge badgeContent={urgentCount} color="error">
                            <CampaignIcon sx={{fontSize: 40, color: "#667eea"}}/>
                        </Badge>
                    </Box>

                    {/* Summary Cards */}
                    <Grid container spacing={3} sx={{mb: 4}}>
                        <Grid size={{xs: 12, sm: 6, md: 3}}>
                            <Card sx={{
                                background: "linear-gradient(45deg, #667eea, #764ba2)",
                                color: "white"
                            }}>
                                <CardContent>
                                    <Typography variant="h6" sx={{mb: 1}}>
                                        Toplam Duyuru
                                    </Typography>
                                    <Typography variant="h3" sx={{fontWeight: "bold"}}>
                                        {announcements.length}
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
                                        Acil Duyuru
                                    </Typography>
                                    <Typography variant="h3" sx={{fontWeight: "bold"}}>
                                        {urgentCount}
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
                                    <Typography variant="h6" sx={{mb: 1}}>
                                        Aktif Duyuru
                                    </Typography>
                                    <Typography variant="h3" sx={{fontWeight: "bold"}}>
                                        {activeCount}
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
                                        Yer İşaretli
                                    </Typography>
                                    <Typography variant="h3" sx={{fontWeight: "bold"}}>
                                        {bookmarkedItems.length}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>

                    {/* Filter Section */}
                    <Card sx={{mb: 3}}>
                        <CardContent>
                            <FormControl sx={{minWidth: 200}}>
                                <InputLabel>Filtrele</InputLabel>
                                <Select
                                    value={filterType}
                                    onChange={(e) => setFilterType(e.target.value)}
                                    label="Filtrele"
                                >
                                    <MenuItem value="all">Tümü</MenuItem>
                                    <MenuItem value="urgent">Acil Duyurular</MenuItem>
                                    <MenuItem value="bookmarked">Yer İşaretliler</MenuItem>
                                    <MenuItem value="regulation">Düzenlemeler</MenuItem>
                                    <MenuItem value="schedule">Program</MenuItem>
                                    <MenuItem value="education">Eğitim</MenuItem>
                                    <MenuItem value="safety">Güvenlik</MenuItem>
                                </Select>
                            </FormControl>
                        </CardContent>
                    </Card>

                    {/* Announcements Grid */}
                    <Grid container spacing={3}>
                        {filteredAnnouncements.map((announcement) => (
                            <Grid size={{xs: 12, md: 6}} key={announcement.id}>
                                <Card
                                    sx={{
                                        height: "100%",
                                        border: announcement.isUrgent ? "2px solid #ef4444" : "1px solid #e0e0e0",
                                        position: "relative"
                                    }}
                                >
                                    <CardContent>
                                        {/* Header */}
                                        <Box sx={{
                                            display: "flex",
                                            alignItems: "flex-start",
                                            justifyContent: "space-between",
                                            mb: 2
                                        }}>
                                            <Box sx={{display: "flex", alignItems: "center", gap: 1, flexGrow: 1}}>
                                                {getTypeIcon(announcement.type)}
                                                <Box>
                                                    <Typography variant="h6" sx={{fontWeight: "bold", lineHeight: 1.2}}>
                                                        {announcement.title}
                                                    </Typography>
                                                    <Box sx={{display: "flex", alignItems: "center", gap: 1, mt: 0.5}}>
                                                        <Chip
                                                            label={getTypeLabel(announcement.type)}
                                                            size="small"
                                                            sx={{
                                                                backgroundColor: getPriorityColor(announcement.priority),
                                                                color: "white",
                                                                fontSize: "0.7rem"
                                                            }}
                                                        />
                                                        {announcement.isUrgent && (
                                                            <Chip
                                                                label="ACİL"
                                                                size="small"
                                                                color="error"
                                                            />
                                                        )}
                                                    </Box>
                                                </Box>
                                            </Box>
                                            <IconButton
                                                onClick={() => handleBookmark(announcement.id)}
                                                size="small"
                                            >
                                                {bookmarkedItems.includes(announcement.id) ? (
                                                    <BookmarkIcon color="primary"/>
                                                ) : (
                                                    <BookmarkBorderIcon/>
                                                )}
                                            </IconButton>
                                        </Box>

                                        {/* Content */}
                                        <Typography variant="body2" sx={{mb: 2, lineHeight: 1.5}}>
                                            {announcement.content.length > 150
                                                ? `${announcement.content.substring(0, 150)}...`
                                                : announcement.content
                                            }
                                        </Typography>

                                        {/* Author Info */}
                                        <Box sx={{display: "flex", alignItems: "center", gap: 2, mb: 2}}>
                                            <Avatar sx={{width: 32, height: 32, backgroundColor: "#667eea"}}>
                                                {announcement.author.split(' ').map(n => n[0]).join('')}
                                            </Avatar>
                                            <Box>
                                                <Typography variant="body2" sx={{fontWeight: "medium"}}>
                                                    {announcement.author}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {announcement.authorRole} • {announcement.department}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        <Divider sx={{my: 2}}/>

                                        {/* Footer */}
                                        <Box sx={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center"
                                        }}>
                                            <Box>
                                                <Typography variant="caption" color="text.secondary">
                                                    {formatDate(announcement.createdAt)}
                                                </Typography>
                                                {announcement.expiresAt && (
                                                    <Typography variant="caption" color="error" sx={{display: "block"}}>
                                                        Son tarih: {formatDate(announcement.expiresAt)}
                                                    </Typography>
                                                )}
                                            </Box>
                                            <Box sx={{display: "flex", gap: 1}}>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleViewDetails(announcement)}
                                                >
                                                    <VisibilityIcon/>
                                                </IconButton>
                                                <IconButton size="small">
                                                    <ShareIcon/>
                                                </IconButton>
                                            </Box>
                                        </Box>

                                        {/* Tags */}
                                        {announcement.tags.length > 0 && (
                                            <Box sx={{mt: 2, display: "flex", flexWrap: "wrap", gap: 0.5}}>
                                                {announcement.tags.map((tag, index) => (
                                                    <Chip
                                                        key={index}
                                                        label={tag}
                                                        size="small"
                                                        variant="outlined"
                                                        sx={{fontSize: "0.7rem"}}
                                                    />
                                                ))}
                                            </Box>
                                        )}

                                        {/* Views Counter */}
                                        <Box sx={{position: "absolute", top: 8, right: 8}}>
                                            <Typography variant="caption" color="text.secondary">
                                                {announcement.views} görüntülenme
                                            </Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>

                    {filteredAnnouncements.length === 0 && (
                        <Card>
                            <CardContent>
                                <Box sx={{textAlign: "center", py: 4}}>
                                    <CampaignIcon sx={{fontSize: 48, color: "#e0e0e0", mb: 2}}/>
                                    <Typography variant="h6" color="text.secondary">
                                        Duyuru bulunamadı
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Seçilen filtreye uygun duyuru bulunmuyor.
                                    </Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    )}
                </motion.div>

                {/* Announcement Detail Dialog */}
                <Dialog open={detailDialogOpen} onClose={() => setDetailDialogOpen(false)} maxWidth="md" fullWidth>
                    <DialogTitle>
                        {selectedAnnouncement?.title}
                    </DialogTitle>
                    <DialogContent>
                        {selectedAnnouncement && (
                            <Box>
                                {/* Author and Meta Info */}
                                <Box sx={{display: "flex", alignItems: "center", gap: 2, mb: 3}}>
                                    <Avatar sx={{backgroundColor: "#667eea"}}>
                                        {selectedAnnouncement.author.split(' ').map((n: string) => n[0]).join('')}
                                    </Avatar>
                                    <Box>
                                        <Typography variant="body1" sx={{fontWeight: "medium"}}>
                                            {selectedAnnouncement.author}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {selectedAnnouncement.authorRole} • {selectedAnnouncement.department}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            {formatDate(selectedAnnouncement.createdAt)}
                                        </Typography>
                                    </Box>
                                </Box>

                                {/* Content */}
                                <Typography variant="body1" sx={{mb: 3, lineHeight: 1.6}}>
                                    {selectedAnnouncement.content}
                                </Typography>

                                {/* Attachments */}
                                {selectedAnnouncement.attachments.length > 0 && (
                                    <Box sx={{mb: 3}}>
                                        <Typography variant="body2" sx={{fontWeight: "medium", mb: 1}}>
                                            Ekler:
                                        </Typography>
                                        {selectedAnnouncement.attachments.map((attachment: string, index: number) => (
                                            <Chip
                                                key={index}
                                                label={attachment}
                                                onClick={() => console.log("Download:", attachment)}
                                                sx={{mr: 1, mb: 1}}
                                            />
                                        ))}
                                    </Box>
                                )}

                                {/* Tags */}
                                {selectedAnnouncement.tags.length > 0 && (
                                    <Box sx={{mb: 2}}>
                                        <Typography variant="body2" sx={{fontWeight: "medium", mb: 1}}>
                                            Etiketler:
                                        </Typography>
                                        <Box sx={{display: "flex", flexWrap: "wrap", gap: 0.5}}>
                                            {selectedAnnouncement.tags.map((tag: string, index: number) => (
                                                <Chip
                                                    key={index}
                                                    label={tag}
                                                    size="small"
                                                    variant="outlined"
                                                />
                                            ))}
                                        </Box>
                                    </Box>
                                )}

                                {/* Expiry Date */}
                                {selectedAnnouncement.expiresAt && (
                                    <Alert severity="warning" sx={{mt: 2}}>
                                        Bu duyuru {formatDate(selectedAnnouncement.expiresAt)} tarihinde geçerliliğini
                                        yitirecektir.
                                    </Alert>
                                )}
                            </Box>
                        )}
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setDetailDialogOpen(false)}>
                            Kapat
                        </Button>
                        <Button
                            variant="contained"
                            onClick={() => handleBookmark(selectedAnnouncement?.id || 0)}
                        >
                            {bookmarkedItems.includes(selectedAnnouncement?.id || 0) ? "Yer İşaretini Kaldır" : "Yer İşaretine Ekle"}
                        </Button>
                    </DialogActions>
                </Dialog>
            </Container>
            <Footer/>
        </>
    );
};

export default AnnouncementsPage;
