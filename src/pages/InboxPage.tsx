import React, {useState} from "react";
import {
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
    IconButton,
    InputLabel,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    MenuItem,
    Select,
    TextField,
    Typography
} from "@mui/material";
import {motion} from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import InboxIcon from "@mui/icons-material/Inbox";
import NotificationsIcon from "@mui/icons-material/Notifications";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import ReplyIcon from "@mui/icons-material/Reply";
import DeleteIcon from "@mui/icons-material/Delete";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import CreateIcon from "@mui/icons-material/Create";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import InfoIcon from "@mui/icons-material/Info";
import WorkIcon from "@mui/icons-material/Work";
import PaymentIcon from "@mui/icons-material/Payment";
import Grid from "@mui/material/Grid";

interface Message {
    id: number;
    sender: string;
    subject: string;
    message: string;
    timestamp: string;
    isRead: boolean;
    type: string;
    priority: string;
    avatar?: string;
}

const InboxPage: React.FC = () => {
    const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
    const [replyDialogOpen, setReplyDialogOpen] = useState(false);
    const [filterType, setFilterType] = useState("all");
    const [replyText, setReplyText] = useState("");

    const messages = [
        {
            id: 1,
            type: "approval",
            priority: "high",
            subject: "Temmuz Ayı Vardiya Onayı Gerekli",
            sender: "Sistem",
            senderRole: "Sistem",
            timestamp: "2 saat önce",
            isRead: false,
            message: "Temmuz ayına ait 3 adet vardiya kaydınız onay bekliyor. Lütfen vardiyalarınızı kontrol edip onaylayın.",
            content: "Temmuz ayına ait 3 adet vardiya kaydınız onay bekliyor. Lütfen vardiyalarınızı kontrol edip onaylayın.",
            actionRequired: true,
            actions: ["approve", "reject"]
        },
        {
            id: 2,
            type: "payment",
            priority: "medium",
            subject: "Haziran Ayı Ödemesi Hesabınıza Yatırıldı",
            sender: "Finansman Departmanı",
            senderRole: "Admin",
            timestamp: "1 gün önce",
            isRead: true,
            message: "Haziran ayına ait ₺52.650 tutarındaki net ödemeniz hesabınıza yatırılmıştır. Detaylar için aylık kazanç raporunuzu inceleyebilirsiniz.",
            content: "Haziran ayına ait ₺52.650 tutarındaki net ödemeniz hesabınıza yatırılmıştır. Detaylar için aylık kazanç raporunuzu inceleyebilirsiniz.",
            actionRequired: false,
            actions: []
        },
        {
            id: 3,
            type: "shift",
            priority: "medium",
            subject: "Vardiya Değişiklik Talebi",
            sender: "Dr. Ayşe Kaya",
            senderRole: "Doktor",
            timestamp: "2 gün önce",
            isRead: false,
            message: "15 Temmuz gece vardiyamı sizinle değiştirmek istiyorum. 16 Temmuz gündüz vardiyasını karşılığında alabilirim.",
            content: "15 Temmuz gece vardiyamı sizinle değiştirmek istiyorum. 16 Temmuz gündüz vardiyasını karşılığında alabilirim.",
            actionRequired: true,
            actions: ["approve", "reject", "reply"]
        },
        {
            id: 4,
            type: "announcement",
            priority: "low",
            subject: "Yeni Döner Sermaye Düzenlemeleri",
            sender: "Prof. Dr. Mehmet Başhekim",
            senderRole: "Başhekim",
            timestamp: "3 gün önce",
            isRead: true,
            message: "Sağlık Bakanlığı'nın yeni döner sermaye düzenlemeleri hakkında bilgilendirme toplantısı 20 Temmuz Cumartesi günü saat 14:00'te yapılacaktır.",
            content: "Sağlık Bakanlığı'nın yeni döner sermaye düzenlemeleri hakkında bilgilendirme toplantısı 20 Temmuz Cumartesi günü saat 14:00'te yapılacaktır.",
            actionRequired: false,
            actions: []
        },
        {
            id: 5,
            type: "group",
            priority: "medium",
            subject: "Grup Toplantısı Hatırlatması",
            sender: "Kardiyoloji Grubu",
            senderRole: "Grup",
            timestamp: "1 hafta önce",
            isRead: true,
            message: "Bu ay grup toplantımız 25 Temmuz Perşembe günü saat 16:00'da yapılacaktır. Gündem: aylık performans değerlendirmesi ve Ağustos vardiya planlaması.",
            content: "Bu ay grup toplantımız 25 Temmuz Perşembe günü saat 16:00'da yapılacaktır. Gündem: aylık performans değerlendirmesi ve Ağustos vardiya planlaması.",
            actionRequired: false,
            actions: []
        },
        {
            id: 6,
            type: "system",
            priority: "high",
            subject: "Profil Doğrulama Gerekli",
            sender: "Sistem",
            senderRole: "Sistem",
            timestamp: "1 hafta önce",
            isRead: false,
            message: "Telefon numaranızın doğrulanması gerekiyor. SMS ile gönderilen doğrulama kodunu girerek işlemi tamamlayabilirsiniz.",
            content: "Telefon numaranızın doğrulanması gerekiyor. SMS ile gönderilen doğrulama kodunu girerek işlemi tamamlayabilirsiniz.",
            actionRequired: true,
            actions: ["verify"]
        }
    ];

    const getMessageIcon = (type: string) => {
        switch (type) {
            case "approval":
                return <CheckCircleIcon sx={{color: "#f59e0b"}}/>;
            case "payment":
                return <PaymentIcon sx={{color: "#10b981"}}/>;
            case "shift":
                return <WorkIcon sx={{color: "#667eea"}}/>;
            case "announcement":
                return <NotificationsIcon sx={{color: "#ef4444"}}/>;
            case "group":
                return <InboxIcon sx={{color: "#764ba2"}}/>;
            case "system":
                return <InfoIcon sx={{color: "#6b7280"}}/>;
            default:
                return <InboxIcon/>;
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

    const getTypeLabel = (type: string) => {
        switch (type) {
            case "approval":
                return "Onay";
            case "payment":
                return "Ödeme";
            case "shift":
                return "Vardiya";
            case "announcement":
                return "Duyuru";
            case "group":
                return "Grup";
            case "system":
                return "Sistem";
            default:
                return "Genel";
        }
    };

    const filteredMessages = messages.filter(message => {
        if (filterType === "all") return true;
        if (filterType === "unread") return !message.isRead;
        if (filterType === "action_required") return message.actionRequired;
        return message.type === filterType;
    });

    const unreadCount = messages.filter(m => !m.isRead).length;
    const actionRequiredCount = messages.filter(m => m.actionRequired).length;

    const handleAction = (messageId: number, action: string) => {
        console.log(`Action: ${action} for message: ${messageId}`);
        // Handle different actions here
    };

    const handleReply = (message: Message) => {
        setSelectedMessage(message);
        setReplyDialogOpen(true);
    };

    const sendReply = () => {
        console.log("Sending reply:", replyText);
        setReplyDialogOpen(false);
        setReplyText("");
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
                    <Box sx={{mb: 4, display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                        <Box>
                            <Typography variant="h4" sx={{fontWeight: "bold", mb: 1}}>
                                Gelen Kutusu
                            </Typography>
                            <Typography variant="body1" color="text.secondary">
                                Sistem mesajları, onaylar ve bildirimler
                            </Typography>
                        </Box>
                        <Badge badgeContent={unreadCount} color="error">
                            <InboxIcon sx={{fontSize: 40, color: "#667eea"}}/>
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
                                        Toplam Mesaj
                                    </Typography>
                                    <Typography variant="h3" sx={{fontWeight: "bold"}}>
                                        {messages.length}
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
                                        Okunmamış
                                    </Typography>
                                    <Typography variant="h3" sx={{fontWeight: "bold"}}>
                                        {unreadCount}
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
                                        Eylem Gerekli
                                    </Typography>
                                    <Typography variant="h3" sx={{fontWeight: "bold"}}>
                                        {actionRequiredCount}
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
                                        Bu Hafta
                                    </Typography>
                                    <Typography variant="h3" sx={{fontWeight: "bold"}}>
                                        4
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>

                    <Grid container spacing={3}>
                        {/* Messages List */}
                        <Grid size={{xs: 12, md: 8}}>
                            <Card>
                                <CardContent>
                                    {/* Filter Tabs */}
                                    <Box sx={{mb: 3}}>
                                        <FormControl sx={{minWidth: 200}}>
                                            <InputLabel>Filtrele</InputLabel>
                                            <Select
                                                value={filterType}
                                                onChange={(e) => setFilterType(e.target.value)}
                                                label="Filtrele"
                                            >
                                                <MenuItem value="all">Tümü</MenuItem>
                                                <MenuItem value="unread">Okunmamış</MenuItem>
                                                <MenuItem value="action_required">Eylem Gerekli</MenuItem>
                                                <MenuItem value="approval">Onaylar</MenuItem>
                                                <MenuItem value="payment">Ödemeler</MenuItem>
                                                <MenuItem value="shift">Vardiya</MenuItem>
                                                <MenuItem value="announcement">Duyurular</MenuItem>
                                            </Select>
                                        </FormControl>
                                    </Box>

                                    <List>
                                        {filteredMessages.map((message, index) => (
                                            <React.Fragment key={message.id}>
                                                <ListItem
                                                    sx={{
                                                        backgroundColor: !message.isRead ? "#f0f4ff" : "transparent",
                                                        borderRadius: 2,
                                                        mb: 1,
                                                        border: message.actionRequired ? "1px solid #f59e0b" : "1px solid transparent"
                                                    }}
                                                >
                                                    <ListItemAvatar>
                                                        <Avatar sx={{backgroundColor: "transparent"}}>
                                                            {getMessageIcon(message.type)}
                                                        </Avatar>
                                                    </ListItemAvatar>
                                                    <ListItemText
                                                        primary={
                                                            <Box sx={{
                                                                display: "flex",
                                                                alignItems: "center",
                                                                gap: 1,
                                                                mb: 0.5
                                                            }}>
                                                                <Typography
                                                                    variant="body1"
                                                                    sx={{
                                                                        fontWeight: !message.isRead ? "bold" : "normal",
                                                                        flexGrow: 1
                                                                    }}
                                                                >
                                                                    {message.subject}
                                                                </Typography>
                                                                <Chip
                                                                    label={getTypeLabel(message.type)}
                                                                    size="small"
                                                                    sx={{
                                                                        backgroundColor: getPriorityColor(message.priority),
                                                                        color: "white",
                                                                        fontSize: "0.7rem"
                                                                    }}
                                                                />
                                                                {message.actionRequired && (
                                                                    <PriorityHighIcon
                                                                        sx={{color: "#f59e0b", fontSize: 20}}/>
                                                                )}
                                                            </Box>
                                                        }
                                                        secondary={
                                                            <Box>
                                                                <Typography variant="body2" color="text.secondary"
                                                                            sx={{mb: 0.5}}>
                                                                    {message.content.substring(0, 100)}...
                                                                </Typography>
                                                                <Typography variant="caption" color="text.secondary">
                                                                    {message.sender} • {message.timestamp}
                                                                </Typography>
                                                            </Box>
                                                        }
                                                    />

                                                    <Box sx={{display: "flex", flexDirection: "column", gap: 1}}>
                                                        {message.actions.includes("approve") && (
                                                            <IconButton
                                                                color="success"
                                                                size="small"
                                                                onClick={() => handleAction(message.id, "approve")}
                                                            >
                                                                <CheckCircleIcon/>
                                                            </IconButton>
                                                        )}
                                                        {message.actions.includes("reject") && (
                                                            <IconButton
                                                                color="error"
                                                                size="small"
                                                                onClick={() => handleAction(message.id, "reject")}
                                                            >
                                                                <CancelIcon/>
                                                            </IconButton>
                                                        )}
                                                        {message.actions.includes("reply") && (
                                                            <IconButton
                                                                color="primary"
                                                                size="small"
                                                                onClick={() => handleReply(message)}
                                                            >
                                                                <ReplyIcon/>
                                                            </IconButton>
                                                        )}
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => handleAction(message.id, "delete")}
                                                        >
                                                            <DeleteIcon/>
                                                        </IconButton>
                                                    </Box>
                                                </ListItem>
                                                {index < filteredMessages.length - 1 && <Divider/>}
                                            </React.Fragment>
                                        ))}
                                    </List>

                                    {filteredMessages.length === 0 && (
                                        <Box sx={{textAlign: "center", py: 4}}>
                                            <InboxIcon sx={{fontSize: 48, color: "#e0e0e0", mb: 2}}/>
                                            <Typography variant="h6" color="text.secondary">
                                                Mesaj bulunamadı
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                Seçilen filtreye uygun mesaj bulunmuyor.
                                            </Typography>
                                        </Box>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Quick Actions */}
                        <Grid size={{xs: 12, md: 4}}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" sx={{fontWeight: "bold", mb: 3}}>
                                        Hızlı İşlemler
                                    </Typography>

                                    <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
                                        <Button
                                            fullWidth
                                            variant="outlined"
                                            startIcon={<MarkEmailReadIcon/>}
                                        >
                                            Tümünü Okundu İşaretle
                                        </Button>

                                        <Button
                                            fullWidth
                                            variant="outlined"
                                            startIcon={<CheckCircleIcon/>}
                                            color="success"
                                        >
                                            Bekleyen Onayları Görüntüle
                                        </Button>

                                        <Button
                                            fullWidth
                                            variant="contained"
                                            startIcon={<CreateIcon/>}
                                            sx={{
                                                background: "linear-gradient(45deg, #667eea, #764ba2)",
                                                "&:hover": {
                                                    background: "linear-gradient(45deg, #5a67d8, #6b46c1)"
                                                }
                                            }}
                                        >
                                            Yeni Mesaj
                                        </Button>
                                    </Box>

                                    <Divider sx={{my: 3}}/>

                                    <Typography variant="body1" sx={{fontWeight: "medium", mb: 2}}>
                                        Son Aktiviteler
                                    </Typography>

                                    <List dense>
                                        <ListItem>
                                            <ListItemText
                                                primary="Vardiya onaylandı"
                                                secondary="2 saat önce"
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <ListItemText
                                                primary="Ödeme alındı"
                                                secondary="1 gün önce"
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <ListItemText
                                                primary="Profil güncellendi"
                                                secondary="3 gün önce"
                                            />
                                        </ListItem>
                                    </List>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </motion.div>

                {/* Reply Dialog */}
                <Dialog open={replyDialogOpen} onClose={() => setReplyDialogOpen(false)} maxWidth="md" fullWidth>
                    <DialogTitle>Mesajı Yanıtla</DialogTitle>
                    <DialogContent>
                        {selectedMessage && (
                            <Box sx={{mb: 3}}>
                                <Typography variant="body2" color="text.secondary">
                                    Yanıtlanan: {selectedMessage.subject}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Gönderen: {selectedMessage.sender}
                                </Typography>
                            </Box>
                        )}
                        <TextField
                            fullWidth
                            multiline
                            rows={4}
                            placeholder="Yanıtınızı yazın..."
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                        />
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setReplyDialogOpen(false)}>
                            İptal
                        </Button>
                        <Button onClick={sendReply} variant="contained">
                            Gönder
                        </Button>
                    </DialogActions>
                </Dialog>
            </Container>
            <Footer/>
        </>
    );
};

export default InboxPage;
