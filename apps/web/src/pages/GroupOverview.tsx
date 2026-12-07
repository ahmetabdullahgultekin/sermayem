import React, {useCallback, useEffect, useState} from "react";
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
import GroupIcon from "@mui/icons-material/Group";
import MessageIcon from "@mui/icons-material/Message";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SettingsIcon from "@mui/icons-material/Settings";
import SearchIcon from "@mui/icons-material/Search";
import SendIcon from "@mui/icons-material/Send";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EuroIcon from "@mui/icons-material/Euro";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import {useAuth} from "../hooks/useAuth";
import {getUsersByGroupId} from "../services/user.service";
import {getMonthlyPaymentsByUserId} from "../services/payment.service";
import {type Announcement, createAnnouncement, getAnnouncementsByGroupId} from "../services/announcement.service";
import type {User} from "../types/user";
import {UserRole} from "../types/enums";

const GroupOverview: React.FC = () => {
    const {userProfile} = useAuth();
    const [searchTerm, setSearchTerm] = useState("");
    const [newMessage, setNewMessage] = useState("");
    const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
    const [inviteEmail, setInviteEmail] = useState("");
    const [groupMembers, setGroupMembers] = useState<User[]>([]);
    const [groupInfo, setGroupInfo] = useState({
        name: "",
        hospital: "",
        branch: "",
        totalMembers: 0,
        totalBudget: 0,
        monthlyTarget: 180000,
        currentMonth: 0,
        averageShifts: 0
    });
    const [groupMessages, setGroupMessages] = useState<Announcement[]>([]);

    const loadGroupData = useCallback(async () => {
        if (!userProfile?.groupId) return;

        try {
            // Grup üyelerini getir
            const members = await getUsersByGroupId(userProfile.groupId);
            setGroupMembers(members);

            // Grup bilgilerini güncelle
            if (members.length > 0) {
                const firstMember = members[0];
                setGroupInfo(prev => ({
                    ...prev,
                    name: `${firstMember.hospital} ${firstMember.department}`,
                    hospital: firstMember.hospital,
                    branch: firstMember.department,
                    totalMembers: members.length
                }));
            }

            // Grup istatistiklerini hesapla
            let totalCurrentMonth = 0;
            let totalShifts = 0;

            for (const member of members) {
                try {
                    const payments = await getMonthlyPaymentsByUserId(Number(member.id));
                    const currentMonthPayment = payments.find(p => p.month.startsWith('2025-07'));
                    if (currentMonthPayment) {
                        totalCurrentMonth += currentMonthPayment.netAmount;
                        totalShifts += currentMonthPayment.totalShifts;
                    }
                } catch (error) {
                    console.error(`Error loading payments for user ${member.id}:`, error);
                }
            }

            setGroupInfo(prev => ({
                ...prev,
                currentMonth: totalCurrentMonth,
                averageShifts: members.length > 0 ? Math.round(totalShifts / members.length) : 0,
                totalBudget: totalCurrentMonth * 12 // Yıllık tahmini
            }));

        } catch (error) {
            console.error('Error loading group data:', error);
        }
    }, [userProfile?.groupId]);

    const loadGroupMessages = useCallback(async () => {
        if (!userProfile?.groupId) return;

        try {
            const messages = await getAnnouncementsByGroupId(userProfile.groupId.toString());
            setGroupMessages(messages);
        } catch (error) {
            console.error('Error loading group messages:', error);
        }
    }, [userProfile?.groupId]);

    useEffect(() => {
        loadGroupData();
        loadGroupMessages();
    }, [loadGroupData, loadGroupMessages]);

    // Arama filtresi
    const filteredMembers = groupMembers.filter(member =>
        member.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSendMessage = async () => {
        if (newMessage.trim() && userProfile?.groupId) {
            try {
                await createAnnouncement({
                    groupId: userProfile.groupId.toString(),
                    senderId: userProfile.id.toString(),
                    senderName: userProfile.fullName,
                    message: newMessage.trim(),
                    isFromAdmin: userProfile.role === UserRole.ADMIN || userProfile.role === UserRole.HEAD_DOCTOR
                });

                setNewMessage("");
                // Reload messages after sending
                loadGroupMessages();
            } catch (error) {
                console.error('Error sending message:', error);
            }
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
                                                                backgroundColor: member.role === UserRole.HEAD_DOCTOR ? '#667eea' : '#10b981',
                                                                width: 50,
                                                                height: 50
                                                            }}
                                                        >
                                                            {(member.name || member.fullName) ?
                                                                (member.name || member.fullName).split(' ').map((n: string) => n[0]).join('') :
                                                                '?'
                                                            }
                                                        </Avatar>
                                                    </Badge>
                                                </ListItemAvatar>
                                                <ListItemText
                                                    primary={
                                                        <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                                                            <Typography variant="body1" sx={{fontWeight: "medium"}}>
                                                                {member.name || member.fullName}
                                                            </Typography>
                                                            {member.role === UserRole.HEAD_DOCTOR && (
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
                                                                {member.title} • Son
                                                                aktif: {member.lastActive || 'Bilinmiyor'}
                                                            </Typography>
                                                            <Typography variant="body2" color="text.secondary">
                                                                Bu ay: {member.shiftsThisMonth || 0} vardiya •
                                                                ₺{(member.earnings || 0).toLocaleString()} kazanç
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
                                                backgroundColor: message.isFromAdmin ? "#f3f4f6" : "white",
                                                border: message.isFromAdmin ? "1px solid #e5e7eb" : "1px solid #f3f4f6"
                                            }}
                                        >
                                            <Box sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 1,
                                                fontWeight: "medium",
                                                mb: 1
                                            }}>
                                                <Typography variant="body2" component="span">
                                                    {message.senderName}
                                                </Typography>
                                                {message.isFromAdmin && (
                                                    <Chip
                                                        label="Admin"
                                                        size="small"
                                                        color="primary"
                                                        variant="outlined"
                                                    />
                                                )}
                                            </Box>
                                            <Typography variant="body2" sx={{mb: 1}}>
                                                {message.message}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {message.createdAt.toLocaleString()}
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
    );
};

export default GroupOverview;
