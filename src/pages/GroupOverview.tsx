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
    Grid,
    InputAdornment,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Paper,
    TextField,
    Typography
} from "@mui/material";
import {motion} from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GroupIcon from "@mui/icons-material/Group";
import MessageIcon from "@mui/icons-material/Message";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SettingsIcon from "@mui/icons-material/Settings";
import SearchIcon from "@mui/icons-material/Search";
import SendIcon from "@mui/icons-material/Send";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EuroIcon from "@mui/icons-material/Euro";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const GroupOverview: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [newMessage, setNewMessage] = useState("");
    const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
    const [inviteEmail, setInviteEmail] = useState("");

    const groupInfo = {
        name: "Ankara Şehir Hastanesi Kardiyoloji",
        hospital: "Ankara Şehir Hastanesi",
        branch: "Kardiyoloji",
        totalMembers: 12,
        totalBudget: 2850000,
        monthlyTarget: 180000,
        currentMonth: 156000,
        averageShifts: 16
    };

    const groupMembers = [
        {
            id: 1,
            name: "Prof. Dr. Ahmet Yılmaz",
            title: "Prof. Dr.",
            role: "Başhekim",
            isOnline: true,
            shiftsThisMonth: 18,
            earnings: 45750,
            joinDate: "2023-01-15",
            lastActive: "Şimdi"
        },
        {
            id: 2,
            name: "Dr. Ayşe Kaya",
            title: "Dr.",
            role: "Doktor",
            isOnline: false,
            shiftsThisMonth: 16,
            earnings: 42000,
            joinDate: "2023-02-20",
            lastActive: "2 saat önce"
        },
        {
            id: 3,
            name: "Doç. Dr. Mehmet Özkan",
            title: "Doç. Dr.",
            role: "Doktor",
            isOnline: true,
            shiftsThisMonth: 20,
            earnings: 52500,
            joinDate: "2023-01-10",
            lastActive: "Şimdi"
        },
        {
            id: 4,
            name: "Dr. Fatma Demir",
            title: "Dr.",
            role: "Doktor",
            isOnline: false,
            shiftsThisMonth: 14,
            earnings: 38250,
            joinDate: "2023-03-05",
            lastActive: "1 gün önce"
        },
        {
            id: 5,
            name: "Dr. Can Yıldız",
            title: "Dr.",
            role: "Doktor",
            isOnline: true,
            shiftsThisMonth: 15,
            earnings: 41000,
            joinDate: "2023-02-28",
            lastActive: "5 dakika önce"
        }
    ];

    const groupMessages = [
        {
            id: 1,
            sender: "Prof. Dr. Ahmet Yılmaz",
            message: "Bu ay hedefimizi aştık, tebrikler herkese!",
            timestamp: "2 saat önce",
            isAdmin: true
        },
        {
            id: 2,
            sender: "Dr. Ayşe Kaya",
            message: "Gelecek hafta için vardiya programı hazır mı?",
            timestamp: "4 saat önce",
            isAdmin: false
        },
        {
            id: 3,
            sender: "Doç. Dr. Mehmet Özkan",
            message: "Yeni döner sermaye düzenlemeleri hakkında toplantı yapabiliriz",
            timestamp: "1 gün önce",
            isAdmin: false
        },
        {
            id: 4,
            sender: "Dr. Fatma Demir",
            message: "Nöbet değişikliği için kimse müsait mi?",
            timestamp: "2 gün önce",
            isAdmin: false
        }
    ];

    const filteredMembers = groupMembers.filter(member =>
        member.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSendMessage = () => {
        if (newMessage.trim()) {
            // Add message logic here
            setNewMessage("");
        }
    };

    const handleInviteMember = () => {
        if (inviteEmail) {
            // Send invitation logic here
            setInviteEmail("");
            setInviteDialogOpen(false);
        }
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
                            {groupInfo.name}
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            {groupInfo.hospital} • {groupInfo.branch}
                        </Typography>
                    </Box>

                    {/* Group Statistics */}
                    <Grid container spacing={3} sx={{mb: 4}}>
                        <Grid size={{xs: 12, sm: 6, md: 3}}>
                            <Card sx={{
                                background: "linear-gradient(45deg, #667eea, #764ba2)",
                                color: "white"
                            }}>
                                <CardContent>
                                    <Box sx={{display: "flex", alignItems: "center", mb: 2}}>
                                        <GroupIcon sx={{mr: 2}}/>
                                        <Typography variant="h6">
                                            Toplam Üye
                                        </Typography>
                                    </Box>
                                    <Typography variant="h3" sx={{fontWeight: "bold"}}>
                                        {groupInfo.totalMembers}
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
                                    <Box sx={{display: "flex", alignItems: "center", mb: 2}}>
                                        <EuroIcon sx={{mr: 2}}/>
                                        <Typography variant="h6">
                                            Aylık Kazanç
                                        </Typography>
                                    </Box>
                                    <Typography variant="h3" sx={{fontWeight: "bold"}}>
                                        ₺{groupInfo.currentMonth.toLocaleString()}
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
                                    <Box sx={{display: "flex", alignItems: "center", mb: 2}}>
                                        <AccessTimeIcon sx={{mr: 2}}/>
                                        <Typography variant="h6">
                                            Ortalama Vardiya
                                        </Typography>
                                    </Box>
                                    <Typography variant="h3" sx={{fontWeight: "bold"}}>
                                        {groupInfo.averageShifts}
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
                                    <Box sx={{display: "flex", alignItems: "center", mb: 2}}>
                                        <TrendingUpIcon sx={{mr: 2}}/>
                                        <Typography variant="h6">
                                            Hedef Oranı
                                        </Typography>
                                    </Box>
                                    <Typography variant="h3" sx={{fontWeight: "bold"}}>
                                        %{Math.round((groupInfo.currentMonth / groupInfo.monthlyTarget) * 100)}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>

                    {/* Main Content */}
                    <Grid container spacing={3}>
                        {/* Left Column - Members */}
                        <Grid size={{xs: 12, md: 8}}>
                            <Card>
                                <CardContent>
                                    <Box sx={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        mb: 3
                                    }}>
                                        <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                            Grup Üyeleri
                                        </Typography>
                                        <Box sx={{display: "flex", gap: 1}}>
                                            <Button
                                                variant="outlined"
                                                startIcon={<PersonAddIcon/>}
                                                onClick={() => setInviteDialogOpen(true)}
                                            >
                                                Üye Davet Et
                                            </Button>
                                            <Button
                                                variant="outlined"
                                                startIcon={<SettingsIcon/>}
                                            >
                                                Ayarlar
                                            </Button>
                                        </Box>
                                    </Box>

                                    <TextField
                                        fullWidth
                                        placeholder="Üye ara..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        sx={{mb: 3}}
                                        slotProps={{
                                            input: {
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <SearchIcon/>
                                                    </InputAdornment>
                                                )
                                            }
                                        }}
                                    />

                                    <List>
                                        {filteredMembers.map((member, index) => (
                                            <React.Fragment key={member.id}>
                                                <ListItem sx={{px: 0}}>
                                                    <ListItemAvatar>
                                                        <Badge
                                                            overlap="circular"
                                                            anchorOrigin={{vertical: 'bottom', horizontal: 'right'}}
                                                            badgeContent={
                                                                <Box
                                                                    sx={{
                                                                        width: 12,
                                                                        height: 12,
                                                                        borderRadius: '50%',
                                                                        backgroundColor: member.isOnline ? '#10b981' : '#6b7280',
                                                                        border: '2px solid white'
                                                                    }}
                                                                />
                                                            }
                                                        >
                                                            <Avatar
                                                                sx={{
                                                                    backgroundColor: member.role === 'Başhekim' ? '#667eea' : '#10b981',
                                                                    width: 50,
                                                                    height: 50
                                                                }}
                                                            >
                                                                {member.name.split(' ').map(n => n[0]).join('')}
                                                            </Avatar>
                                                        </Badge>
                                                    </ListItemAvatar>
                                                    <ListItemText
                                                        primary={
                                                            <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                                                                <Typography variant="body1" sx={{fontWeight: "medium"}}>
                                                                    {member.name}
                                                                </Typography>
                                                                {member.role === 'Başhekim' && (
                                                                    <Chip
                                                                        label="Başhekim"
                                                                        size="small"
                                                                        color="primary"
                                                                        variant="outlined"
                                                                    />
                                                                )}
                                                            </Box>
                                                        }
                                                        secondary={
                                                            <Box>
                                                                <Typography variant="body2" color="text.secondary">
                                                                    {member.title} • Son aktif: {member.lastActive}
                                                                </Typography>
                                                                <Typography variant="body2" color="text.secondary">
                                                                    Bu ay: {member.shiftsThisMonth} vardiya •
                                                                    ₺{member.earnings.toLocaleString()} kazanç
                                                                </Typography>
                                                            </Box>
                                                        }
                                                    />
                                                </ListItem>
                                                {index < filteredMembers.length - 1 && <Divider/>}
                                            </React.Fragment>
                                        ))}
                                    </List>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Right Column - Messages */}
                        <Grid size={{xs: 12, md: 4}}>
                            <Card sx={{height: "fit-content"}}>
                                <CardContent>
                                    <Box sx={{display: "flex", alignItems: "center", mb: 3}}>
                                        <MessageIcon sx={{mr: 2, color: "#667eea"}}/>
                                        <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                            Grup Mesajları
                                        </Typography>
                                    </Box>

                                    <Box sx={{maxHeight: 400, overflowY: "auto", mb: 2}}>
                                        {groupMessages.map((message) => (
                                            <Paper
                                                key={message.id}
                                                sx={{
                                                    p: 2,
                                                    mb: 2,
                                                    backgroundColor: message.isAdmin ? "#f3f4f6" : "white",
                                                    border: message.isAdmin ? "1px solid #e5e7eb" : "1px solid #f3f4f6"
                                                }}
                                            >
                                                <Typography variant="body2" sx={{fontWeight: "medium", mb: 1}}>
                                                    {message.sender}
                                                    {message.isAdmin && (
                                                        <Chip
                                                            label="Admin"
                                                            size="small"
                                                            color="primary"
                                                            variant="outlined"
                                                            sx={{ml: 1}}
                                                        />
                                                    )}
                                                </Typography>
                                                <Typography variant="body2" sx={{mb: 1}}>
                                                    {message.message}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {message.timestamp}
                                                </Typography>
                                            </Paper>
                                        ))}
                                    </Box>

                                    <Box sx={{display: "flex", gap: 1}}>
                                        <TextField
                                            fullWidth
                                            placeholder="Mesaj yaz..."
                                            value={newMessage}
                                            onChange={(e) => setNewMessage(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                            size="small"
                                        />
                                        <Button
                                            variant="contained"
                                            onClick={handleSendMessage}
                                            disabled={!newMessage.trim()}
                                            sx={{
                                                minWidth: 'auto',
                                                px: 2,
                                                background: "linear-gradient(45deg, #667eea, #764ba2)",
                                                "&:hover": {
                                                    background: "linear-gradient(45deg, #5a67d8, #6b46c1)"
                                                }
                                            }}
                                        >
                                            <SendIcon/>
                                        </Button>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </motion.div>

                {/* Invite Member Dialog */}
                <Dialog open={inviteDialogOpen} onClose={() => setInviteDialogOpen(false)}>
                    <DialogTitle>Grup Üyesi Davet Et</DialogTitle>
                    <DialogContent>
                        <TextField
                            fullWidth
                            label="E-posta Adresi"
                            type="email"
                            value={inviteEmail}
                            onChange={(e) => setInviteEmail(e.target.value)}
                            placeholder="doktor@example.com"
                            sx={{mt: 2}}
                        />
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setInviteDialogOpen(false)}>
                            İptal
                        </Button>
                        <Button onClick={handleInviteMember} variant="contained">
                            Davet Gönder
                        </Button>
                    </DialogActions>
                </Dialog>
            </Container>
            <Footer/>
        </>
    );
};

export default GroupOverview;
