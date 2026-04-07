import React, {useEffect, useState} from "react";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Container,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormControlLabel,
    Grid,
    IconButton,
    InputAdornment,
    InputLabel,
    MenuItem,
    Select,
    Switch,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from "@mui/material";
import {motion} from "framer-motion";
import SettingsIcon from "@mui/icons-material/Settings";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveIcon from "@mui/icons-material/Save";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import GroupIcon from "@mui/icons-material/Group";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import {useAuth} from "../hooks/useAuth";
import {getUnassignedUsers, getUsersByGroupId, updateUserGroup, updateUserRole} from "../services/user.service";
import type {User} from "../types/user";
import type {UserRole} from "../types/enums";

// Type definitions for better type safety
interface ShiftType {
    id: number;
    name: string;
    startTime: string;
    endTime: string;
    duration: number;
    doctorCount: number;
    baseFee: number;
    hourlyFee: number;
    isActive: boolean;
}

interface GroupSettings {
    groupName: string;
    baseFee: number;
    hourlyFee: number;
    totalBudget: number;
    monthlyBudget: number;
    allowMemberInvites: boolean;
    autoApproveShifts: boolean;
    requireTwoSignatures: boolean;
    sendReminders: boolean;
}

const GroupSettings: React.FC = () => {
    const {userProfile} = useAuth();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    // Group members state
    const [groupMembers, setGroupMembers] = useState<User[]>([]);
    const [unassignedUsers, setUnassignedUsers] = useState<User[]>([]);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

    // Dialog states
    const [addMemberDialog, setAddMemberDialog] = useState(false);
    const [editMemberDialog, setEditMemberDialog] = useState(false);

    const [shiftDialogOpen, setShiftDialogOpen] = useState(false);
    const [editingShift, setEditingShift] = useState<ShiftType | null>(null);

    const [groupSettings, setGroupSettings] = useState<GroupSettings>({
        groupName: "Ankara Şehir Hastanesi Kardiyoloji",
        baseFee: 2500,
        hourlyFee: 150,
        totalBudget: 2850000,
        monthlyBudget: 285000,
        allowMemberInvites: true,
        autoApproveShifts: false,
        requireTwoSignatures: true,
        sendReminders: true
    });

    const [shiftTypes, setShiftTypes] = useState<ShiftType[]>([
        {
            id: 1,
            name: "Gündüz Vardiyası",
            startTime: "08:00",
            endTime: "16:00",
            duration: 8,
            doctorCount: 1,
            baseFee: 2500,
            hourlyFee: 150,
            isActive: true
        },
        {
            id: 2,
            name: "Gece Vardiyası",
            startTime: "20:00",
            endTime: "08:00",
            duration: 12,
            doctorCount: 1,
            baseFee: 3500,
            hourlyFee: 200,
            isActive: true
        },
        {
            id: 3,
            name: "Mesai Vardiyası",
            startTime: "16:00",
            endTime: "20:00",
            duration: 4,
            doctorCount: 1,
            baseFee: 1500,
            hourlyFee: 100,
            isActive: true
        },
        {
            id: 4,
            name: "Hafta Sonu Gündüz",
            startTime: "08:00",
            endTime: "16:00",
            duration: 8,
            doctorCount: 2,
            baseFee: 3000,
            hourlyFee: 175,
            isActive: true
        },
        {
            id: 5,
            name: "Acil Mesai",
            startTime: "00:00",
            endTime: "23:59",
            duration: 24,
            doctorCount: 1,
            baseFee: 5000,
            hourlyFee: 250,
            isActive: false
        }
    ]);

    const [newShift, setNewShift] = useState<ShiftType>({
        id: 0,
        name: "",
        startTime: "",
        endTime: "",
        duration: 0,
        doctorCount: 1,
        baseFee: 0,
        hourlyFee: 0,
        isActive: true
    });

    // Load group members on component mount
    useEffect(() => {
        if (userProfile?.groupId && userProfile.groupId !== -1) {
            loadGroupMembers();
        }
    }, [userProfile]);

    const loadGroupMembers = async () => {
        if (!userProfile?.groupId || userProfile.groupId === -1) return;

        try {
            setLoading(true);
            const members = await getUsersByGroupId(userProfile.groupId);
            setGroupMembers(members);
        } catch (error) {
            console.error("Error loading group members:", error);
            setError("Grup üyeleri yüklenirken hata oluştu");
        } finally {
            setLoading(false);
        }
    };

    const loadUnassignedUsers = async () => {
        try {
            const users = await getUnassignedUsers();
            setUnassignedUsers(users);
        } catch (error) {
            console.error("Error loading unassigned users:", error);
            setError("Atanmamış kullanıcılar yüklenirken hata oluştu");
        }
    };

    const handleAddMember = async (userId: string) => {
        if (!userProfile?.groupId || userProfile.groupId === -1) return;

        try {
            setLoading(true);
            await updateUserGroup(userId, userProfile.groupId);
            setSuccess("Kullanıcı gruba başarıyla eklendi");
            await loadGroupMembers();
            await loadUnassignedUsers();
            setAddMemberDialog(false);
        } catch (error) {
            console.error("Error adding member:", error);
            setError("Kullanıcı gruba eklenirken hata oluştu");
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveMember = async (userId: string) => {
        try {
            setLoading(true);
            await updateUserGroup(userId, -1); // -1 means no group
            setSuccess("Kullanıcı gruptan başarıyla çıkarıldı");
            await loadGroupMembers();
        } catch (error) {
            console.error("Error removing member:", error);
            setError("Kullanıcı gruptan çıkarılırken hata oluştu");
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateMemberRole = async (userId: string, newRole: UserRole) => {
        try {
            setLoading(true);
            await updateUserRole(userId, newRole);
            setSuccess("Kullanıcı rolü başarıyla güncellendi");
            await loadGroupMembers();
            setEditMemberDialog(false);
        } catch (error) {
            console.error("Error updating member role:", error);
            setError("Kullanıcı rolü güncellenirken hata oluştu");
        } finally {
            setLoading(false);
        }
    };

    const handleSaveSettings = async () => {
        setLoading(true);
        setError("");
        setSuccess("");

        try {
            // Mock API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            setSuccess("Grup ayarları başarıyla güncellendi");
        } catch {
            setError("Ayarlar güncellenirken bir hata oluştu");
        } finally {
            setLoading(false);
        }
    };

    const handleSettingChange = (field: keyof GroupSettings, value: string | number | boolean) => {
        setGroupSettings(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleAddShift = () => {
        setEditingShift(null);
        setNewShift({
            id: 0,
            name: "",
            startTime: "",
            endTime: "",
            duration: 0,
            doctorCount: 1,
            baseFee: 0,
            hourlyFee: 0,
            isActive: true
        });
        setShiftDialogOpen(true);
    };

    const handleEditShift = (shift: ShiftType) => {
        setEditingShift(shift);
        setNewShift({...shift});
        setShiftDialogOpen(true);
    };

    const handleSaveShift = () => {
        if (editingShift) {
            // Update existing shift
            setShiftTypes(prev =>
                prev.map(shift =>
                    shift.id === editingShift.id ? {...newShift, id: editingShift.id} : shift
                )
            );
        } else {
            // Add new shift
            setShiftTypes(prev => [
                ...prev,
                {...newShift, id: Date.now()}
            ]);
        }
        setShiftDialogOpen(false);
        setSuccess("Vardiya türü başarıyla kaydedildi");
    };

    const handleDeleteShift = (id: number) => {
        setShiftTypes(prev => prev.filter(shift => shift.id !== id));
        setSuccess("Vardiya türü silindi");
    };

    const handleShiftChange = (field: keyof ShiftType, value: string | number | boolean) => {
        setNewShift(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const calculateTotalEarnings = (shift: ShiftType) => {
        return shift.baseFee + (shift.hourlyFee * shift.duration);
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
                        Grup Ayarları
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Grup ayarlarını, vardiya türlerini ve ücretleri yönetin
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
                    {/* General Settings */}
                    <Grid size={{xs: 12, md: 6}}>
                        <Card>
                            <CardContent>
                                <Box sx={{display: "flex", alignItems: "center", mb: 3}}>
                                    <SettingsIcon sx={{mr: 2, color: "#667eea"}}/>
                                    <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                        Genel Ayarlar
                                    </Typography>
                                </Box>

                                <Grid container spacing={3}>
                                    <Grid size={{xs: 12}}>
                                        <TextField
                                            fullWidth
                                            label="Grup Adı"
                                            value={groupSettings.groupName}
                                            onChange={(e) => handleSettingChange("groupName", e.target.value)}
                                        />
                                    </Grid>

                                    <Grid size={{xs: 12, sm: 6}}>
                                        <TextField
                                            fullWidth
                                            label="Varsayılan Sabit Ücret"
                                            type="number"
                                            value={groupSettings.baseFee}
                                            onChange={(e) => handleSettingChange("baseFee", Number(e.target.value))}
                                            slotProps={{
                                                input: {
                                                    startAdornment: <InputAdornment
                                                        position="start">₺</InputAdornment>
                                                }
                                            }}
                                        />
                                    </Grid>

                                    <Grid size={{xs: 12, sm: 6}}>
                                        <TextField
                                            fullWidth
                                            label="Varsayılan Saatlik Ücret"
                                            type="number"
                                            value={groupSettings.hourlyFee}
                                            onChange={(e) => handleSettingChange("hourlyFee", Number(e.target.value))}
                                            slotProps={{
                                                input: {
                                                    startAdornment: <InputAdornment
                                                        position="start">₺</InputAdornment>
                                                }
                                            }}
                                        />
                                    </Grid>

                                    <Grid size={{xs: 12, sm: 6}}>
                                        <TextField
                                            fullWidth
                                            label="Toplam Bütçe"
                                            type="number"
                                            value={groupSettings.totalBudget}
                                            onChange={(e) => handleSettingChange("totalBudget", Number(e.target.value))}
                                            slotProps={{
                                                input: {
                                                    startAdornment: <InputAdornment
                                                        position="start">₺</InputAdornment>
                                                }
                                            }}
                                        />
                                    </Grid>

                                    <Grid size={{xs: 12, sm: 6}}>
                                        <TextField
                                            fullWidth
                                            label="Aylık Bütçe"
                                            type="number"
                                            value={groupSettings.monthlyBudget}
                                            onChange={(e) => handleSettingChange("monthlyBudget", Number(e.target.value))}
                                            slotProps={{
                                                input: {
                                                    startAdornment: <InputAdornment
                                                        position="start">₺</InputAdornment>
                                                }
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Permission Settings */}
                    <Grid size={{xs: 12, md: 6}}>
                        <Card>
                            <CardContent>
                                <Box sx={{display: "flex", alignItems: "center", mb: 3}}>
                                    <GroupIcon sx={{mr: 2, color: "#667eea"}}/>
                                    <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                        İzin Ayarları
                                    </Typography>
                                </Box>

                                <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={groupSettings.allowMemberInvites}
                                                onChange={(e) => handleSettingChange("allowMemberInvites", e.target.checked)}
                                            />
                                        }
                                        label="Üyeler yeni kişi davet edebilir"
                                    />

                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={groupSettings.autoApproveShifts}
                                                onChange={(e) => handleSettingChange("autoApproveShifts", e.target.checked)}
                                            />
                                        }
                                        label="Vardiyalar otomatik onaylansın"
                                    />

                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={groupSettings.requireTwoSignatures}
                                                onChange={(e) => handleSettingChange("requireTwoSignatures", e.target.checked)}
                                            />
                                        }
                                        label="İki imza gerekli"
                                    />

                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={groupSettings.sendReminders}
                                                onChange={(e) => handleSettingChange("sendReminders", e.target.checked)}
                                            />
                                        }
                                        label="Vardiya hatırlatıcıları gönder"
                                    />
                                </Box>

                                <Box sx={{mt: 3}}>
                                    <Button
                                        fullWidth
                                        variant="contained"
                                        startIcon={<SaveIcon/>}
                                        onClick={handleSaveSettings}
                                        disabled={loading}
                                        sx={{
                                            background: "linear-gradient(45deg, #667eea, #764ba2)",
                                            "&:hover": {
                                                background: "linear-gradient(45deg, #5a67d8, #6b46c1)"
                                            }
                                        }}
                                    >
                                        {loading ? "Kaydediliyor..." : "Ayarları Kaydet"}
                                    </Button>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Shift Types */}
                    <Grid size={{xs: 12}}>
                        <Card>
                            <CardContent>
                                <Box sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    mb: 3
                                }}>
                                    <Box sx={{display: "flex", alignItems: "center"}}>
                                        <AccessTimeIcon sx={{mr: 2, color: "#667eea"}}/>
                                        <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                            Vardiya Türleri
                                        </Typography>
                                    </Box>
                                    <Button
                                        variant="contained"
                                        startIcon={<AddIcon/>}
                                        onClick={handleAddShift}
                                        sx={{
                                            background: "linear-gradient(45deg, #10b981, #059669)",
                                            "&:hover": {
                                                background: "linear-gradient(45deg, #059669, #047857)"
                                            }
                                        }}
                                    >
                                        Vardiya Türü Ekle
                                    </Button>
                                </Box>

                                <TableContainer>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>Vardiya Adı</TableCell>
                                                <TableCell>Saat Aralığı</TableCell>
                                                <TableCell>Süre</TableCell>
                                                <TableCell>Doktor Sayısı</TableCell>
                                                <TableCell>Sabit Ücret</TableCell>
                                                <TableCell>Saatlik Ücret</TableCell>
                                                <TableCell>Toplam Kazanç</TableCell>
                                                <TableCell>Durum</TableCell>
                                                <TableCell>İşlemler</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {shiftTypes.map((shift) => (
                                                <TableRow key={shift.id}>
                                                    <TableCell>{shift.name}</TableCell>
                                                    <TableCell>{shift.startTime} - {shift.endTime}</TableCell>
                                                    <TableCell>{shift.duration} saat</TableCell>
                                                    <TableCell>{shift.doctorCount} doktor</TableCell>
                                                    <TableCell>₺{shift.baseFee.toLocaleString()}</TableCell>
                                                    <TableCell>₺{shift.hourlyFee.toLocaleString()}</TableCell>
                                                    <TableCell>₺{calculateTotalEarnings(shift).toLocaleString()}</TableCell>
                                                    <TableCell>
                                                        <Box
                                                            sx={{
                                                                width: 12,
                                                                height: 12,
                                                                borderRadius: "50%",
                                                                backgroundColor: shift.isActive ? "#10b981" : "#ef4444",
                                                                display: "inline-block"
                                                            }}
                                                        />
                                                    </TableCell>
                                                    <TableCell>
                                                        <IconButton
                                                            onClick={() => handleEditShift(shift)}
                                                            size="small"
                                                            color="primary"
                                                        >
                                                            <EditIcon/>
                                                        </IconButton>
                                                        <IconButton
                                                            onClick={() => handleDeleteShift(shift.id)}
                                                            size="small"
                                                            color="error"
                                                        >
                                                            <DeleteIcon/>
                                                        </IconButton>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Group Members */}
                    <Grid size={{xs: 12}}>
                        <Card>
                            <CardContent>
                                <Box sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    mb: 3
                                }}>
                                    <Box sx={{display: "flex", alignItems: "center"}}>
                                        <GroupIcon sx={{mr: 2, color: "#667eea"}}/>
                                        <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                            Grup Üyeleri
                                        </Typography>
                                    </Box>
                                    <Button
                                        variant="contained"
                                        startIcon={<PersonAddIcon/>}
                                        onClick={() => {
                                            loadUnassignedUsers();
                                            setAddMemberDialog(true);
                                        }}
                                        sx={{
                                            background: "linear-gradient(45deg, #10b981, #059669)",
                                            "&:hover": {
                                                background: "linear-gradient(45deg, #059669, #047857)"
                                            }
                                        }}
                                    >
                                        Üye Ekle
                                    </Button>
                                </Box>

                                <TableContainer>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>Adı Soyadı</TableCell>
                                                <TableCell>E-posta</TableCell>
                                                <TableCell>Rol</TableCell>
                                                <TableCell>Durum</TableCell>
                                                <TableCell>İşlemler</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {groupMembers.map((member) => (
                                                <TableRow key={member.id}>
                                                    <TableCell>{member.fullName}</TableCell>
                                                    <TableCell>{member.email}</TableCell>
                                                    <TableCell>{member.role}</TableCell>
                                                    <TableCell>
                                                        <Box
                                                            sx={{
                                                                width: 12,
                                                                height: 12,
                                                                borderRadius: "50%",
                                                                backgroundColor: member.isActive ? "#10b981" : "#ef4444",
                                                                display: "inline-block"
                                                            }}
                                                        />
                                                    </TableCell>
                                                    <TableCell>
                                                        <IconButton
                                                            onClick={() => {
                                                                setSelectedUser(member);
                                                                setEditMemberDialog(true);
                                                            }}
                                                            size="small"
                                                            color="primary"
                                                        >
                                                            <EditIcon/>
                                                        </IconButton>
                                                        <IconButton
                                                            onClick={() => handleRemoveMember(member.id)}
                                                            size="small"
                                                            color="error"
                                                        >
                                                            <PersonRemoveIcon/>
                                                        </IconButton>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </motion.div>

            {/* Add/Edit Shift Dialog */}
            <Dialog open={shiftDialogOpen} onClose={() => setShiftDialogOpen(false)} maxWidth="md" fullWidth>
                <DialogTitle>
                    {editingShift ? "Vardiya Türünü Düzenle" : "Yeni Vardiya Türü Ekle"}
                </DialogTitle>
                <DialogContent>
                    <Grid container spacing={3} sx={{mt: 1}}>
                        <Grid size={{xs: 12}}>
                            <TextField
                                fullWidth
                                label="Vardiya Adı"
                                value={newShift.name}
                                onChange={(e) => handleShiftChange("name", e.target.value)}
                                placeholder="Gündüz Vardiyası"
                            />
                        </Grid>

                        <Grid size={{xs: 12, sm: 6}}>
                            <TextField
                                fullWidth
                                label="Başlangıç Saati"
                                type="time"
                                value={newShift.startTime}
                                onChange={(e) => handleShiftChange("startTime", e.target.value)}
                                slotProps={{inputLabel: {shrink: true}}}
                            />
                        </Grid>

                        <Grid size={{xs: 12, sm: 6}}>
                            <TextField
                                fullWidth
                                label="Bitiş Saati"
                                type="time"
                                value={newShift.endTime}
                                onChange={(e) => handleShiftChange("endTime", e.target.value)}
                                slotProps={{inputLabel: {shrink: true}}}
                            />
                        </Grid>

                        <Grid size={{xs: 12, sm: 6}}>
                            <TextField
                                fullWidth
                                label="Süre (Saat)"
                                type="number"
                                value={newShift.duration}
                                onChange={(e) => handleShiftChange("duration", Number(e.target.value))}
                            />
                        </Grid>

                        <Grid size={{xs: 12, sm: 6}}>
                            <FormControl fullWidth>
                                <InputLabel>Doktor Sayısı</InputLabel>
                                <Select
                                    value={newShift.doctorCount}
                                    onChange={(e) => handleShiftChange("doctorCount", e.target.value)}
                                    label="Doktor Sayısı"
                                >
                                    <MenuItem value={1}>1 Doktor</MenuItem>
                                    <MenuItem value={2}>2 Doktor</MenuItem>
                                    <MenuItem value={3}>3 Doktor</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>

                        <Grid size={{xs: 12, sm: 6}}>
                            <TextField
                                fullWidth
                                label="Sabit Ücret"
                                type="number"
                                value={newShift.baseFee}
                                onChange={(e) => handleShiftChange("baseFee", Number(e.target.value))}
                                slotProps={{
                                    input: {
                                        startAdornment: <InputAdornment position="start">₺</InputAdornment>
                                    }
                                }}
                            />
                        </Grid>

                        <Grid size={{xs: 12, sm: 6}}>
                            <TextField
                                fullWidth
                                label="Saatlik Ücret"
                                type="number"
                                value={newShift.hourlyFee}
                                onChange={(e) => handleShiftChange("hourlyFee", Number(e.target.value))}
                                slotProps={{
                                    input: {
                                        startAdornment: <InputAdornment position="start">₺</InputAdornment>
                                    }
                                }}
                            />
                        </Grid>

                        <Grid size={{xs: 12}}>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={newShift.isActive}
                                        onChange={(e) => handleShiftChange("isActive", e.target.checked)}
                                    />
                                }
                                label="Vardiya türü aktif"
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setShiftDialogOpen(false)}>
                        İptal
                    </Button>
                    <Button onClick={handleSaveShift} variant="contained">
                        Kaydet
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Add/Edit Member Dialog */}
            <Dialog open={addMemberDialog} onClose={() => setAddMemberDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Grup Üyesi Ekle</DialogTitle>
                <DialogContent>
                    <Grid container spacing={3}>
                        <Grid size={{xs: 12}}>
                            <FormControl fullWidth>
                                <InputLabel>Kullanıcı Seçin</InputLabel>
                                <Select
                                    value={selectedUser?.id || ""}
                                    onChange={(e) => {
                                        const userId = e.target.value;
                                        const user = unassignedUsers.find(u => u.id === userId);
                                        setSelectedUser(user || null);
                                    }}
                                    label="Kullanıcı Seçin"
                                >
                                    {unassignedUsers.map((user) => (
                                        <MenuItem key={user.id} value={user.id}>
                                            {user.fullName} - {user.email}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setAddMemberDialog(false)}>
                        İptal
                    </Button>
                    <Button
                        onClick={() => {
                            if (selectedUser) {
                                handleAddMember(selectedUser.id);
                            }
                        }}
                        variant="contained"
                        disabled={loading || !selectedUser}
                    >
                        {loading ? "Ekleniyor..." : "Ekle"}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Edit Member Dialog */}
            <Dialog open={editMemberDialog} onClose={() => setEditMemberDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Grup Üyesini Düzenle</DialogTitle>
                <DialogContent>
                    {selectedUser && (
                        <Grid container spacing={3}>
                            <Grid size={{xs: 12}}>
                                <TextField
                                    fullWidth
                                    label="Adı Soyadı"
                                    value={selectedUser.fullName}
                                    onChange={(e) => setSelectedUser({...selectedUser, fullName: e.target.value})}
                                />
                            </Grid>

                            <Grid size={{xs: 12}}>
                                <TextField
                                    fullWidth
                                    label="E-posta"
                                    value={selectedUser.email}
                                    onChange={(e) => setSelectedUser({...selectedUser, email: e.target.value})}
                                />
                            </Grid>

                            <Grid size={{xs: 12}}>
                                <FormControl fullWidth>
                                    <InputLabel>Rol Seçin</InputLabel>
                                    <Select
                                        value={selectedUser.role}
                                        onChange={(e) => handleUpdateMemberRole(selectedUser.id, e.target.value as UserRole)}
                                        label="Rol Seçin"
                                    >
                                        <MenuItem value="admin">Admin</MenuItem>
                                        <MenuItem value="editor">Editör</MenuItem>
                                        <MenuItem value="viewer">Görüntüleyici</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid size={{xs: 12}}>
                                <FormControlLabel
                                    control={
                                        <Switch
                                            checked={selectedUser.isActive}
                                            onChange={(e) => setSelectedUser({
                                                ...selectedUser,
                                                isActive: e.target.checked
                                            })}
                                        />
                                    }
                                    label="Kullanıcı aktif"
                                />
                            </Grid>
                        </Grid>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setEditMemberDialog(false)}>
                        İptal
                    </Button>
                    <Button
                        onClick={() => handleUpdateMemberRole(selectedUser!.id, selectedUser!.role)}
                        variant="contained"
                        disabled={loading}
                    >
                        {loading ? "Güncelleniyor..." : "Güncelle"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default GroupSettings;
