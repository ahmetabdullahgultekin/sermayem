import React, {useState} from "react";
import {
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Container,
    FormControl,
    Grid,
    InputLabel,
    LinearProgress,
    List,
    ListItem,
    MenuItem,
    Paper,
    Select,
    Typography
} from "@mui/material";
import {motion} from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BarChartIcon from "@mui/icons-material/BarChart";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import EuroIcon from "@mui/icons-material/Euro";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import GroupIcon from "@mui/icons-material/Group";
import GetAppIcon from "@mui/icons-material/GetApp";

const Statistics: React.FC = () => {
    const [timeRange, setTimeRange] = useState("6months");
    const [chartType, setChartType] = useState("income");

    const monthlyData = [
        {month: "Ocak", income: 45000, shifts: 16, hours: 128, efficiency: 85},
        {month: "Şubat", income: 52000, shifts: 18, hours: 144, efficiency: 92},
        {month: "Mart", income: 48000, shifts: 17, hours: 136, efficiency: 88},
        {month: "Nisan", income: 55000, shifts: 19, hours: 152, efficiency: 95},
        {month: "Mayıs", income: 50000, shifts: 18, hours: 144, efficiency: 90},
        {month: "Haziran", income: 58000, shifts: 20, hours: 160, efficiency: 97}
    ];

    const shiftDistribution = [
        {type: "Gündüz", count: 45, percentage: 38, color: "#667eea"},
        {type: "Gece", count: 52, percentage: 44, color: "#764ba2"},
        {type: "Mesai", count: 12, percentage: 10, color: "#10b981"},
        {type: "Hafta Sonu", count: 9, percentage: 8, color: "#f59e0b"}
    ];

    const performanceMetrics = [
        {metric: "Ortalama Aylık Gelir", value: "₺51.500", change: "+12.5%", trend: "up"},
        {metric: "Ortalama Vardiya Sayısı", value: "18", change: "+2", trend: "up"},
        {metric: "Saatlik Ortalama Kazanç", value: "₺358", change: "+8.3%", trend: "up"},
        {metric: "Verimlilik Oranı", value: "%91", change: "+5%", trend: "up"}
    ];

    const groupComparison = [
        {name: "Dr. Ahmet Yılmaz", shifts: 118, income: 308000, rank: 1, isMe: true},
        {name: "Dr. Mehmet Özkan", shifts: 125, income: 325000, rank: 2, isMe: false},
        {name: "Dr. Ayşe Kaya", shifts: 110, income: 290000, rank: 3, isMe: false},
        {name: "Dr. Fatma Demir", shifts: 98, income: 265000, rank: 4, isMe: false},
        {name: "Dr. Can Yıldız", shifts: 105, income: 280000, rank: 5, isMe: false}
    ];

    const yearlyComparison = [
        {year: "2024", income: 308000, shifts: 118, avgPerShift: 2610},
        {year: "2023", income: 275000, shifts: 125, avgPerShift: 2200},
        {year: "2022", income: 245000, shifts: 132, avgPerShift: 1856}
    ];

    const maxIncome = Math.max(...monthlyData.map(d => d.income));

    const handleExportData = () => {
        const reportData = {
            timeRange,
            monthlyData,
            shiftDistribution,
            performanceMetrics,
            groupComparison,
            yearlyComparison
        };

        const dataStr = JSON.stringify(reportData, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
        const exportFileDefaultName = `istatistikler_${new Date().toISOString().split('T')[0]}.json`;

        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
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
                                İstatistikler
                            </Typography>
                            <Typography variant="body1" color="text.secondary">
                                Detaylı performans analizi ve karşılaştırmalı raporlar
                            </Typography>
                        </Box>
                        <Button
                            variant="contained"
                            startIcon={<GetAppIcon/>}
                            onClick={handleExportData}
                            sx={{
                                background: "linear-gradient(45deg, #667eea, #764ba2)",
                                "&:hover": {
                                    background: "linear-gradient(45deg, #5a67d8, #6b46c1)"
                                }
                            }}
                        >
                            Raporu İndir
                        </Button>
                    </Box>

                    {/* Filters */}
                    <Card sx={{mb: 4}}>
                        <CardContent>
                            <Grid container spacing={3} alignItems="center">
                                <Grid size={{xs: 12, sm: 6, md: 3}}>
                                    <FormControl fullWidth>
                                        <InputLabel>Zaman Aralığı</InputLabel>
                                        <Select
                                            value={timeRange}
                                            onChange={(e) => setTimeRange(e.target.value)}
                                            label="Zaman Aralığı"
                                        >
                                            <MenuItem value="3months">Son 3 Ay</MenuItem>
                                            <MenuItem value="6months">Son 6 Ay</MenuItem>
                                            <MenuItem value="1year">Son 1 Yıl</MenuItem>
                                            <MenuItem value="all">Tümü</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                                <Grid size={{xs: 12, sm: 6, md: 3}}>
                                    <FormControl fullWidth>
                                        <InputLabel>Grafik Türü</InputLabel>
                                        <Select
                                            value={chartType}
                                            onChange={(e) => setChartType(e.target.value)}
                                            label="Grafik Türü"
                                        >
                                            <MenuItem value="income">Gelir Analizi</MenuItem>
                                            <MenuItem value="shifts">Vardiya Analizi</MenuItem>
                                            <MenuItem value="efficiency">Verimlilik</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>

                    {/* Performance Summary */}
                    <Grid container spacing={3} sx={{mb: 4}}>
                        {performanceMetrics.map((metric, index) => (
                            <Grid size={{xs: 12, sm: 6, md: 3}} key={index}>
                                <Card sx={{
                                    background: index === 0 ? "linear-gradient(45deg, #667eea, #764ba2)" :
                                        index === 1 ? "linear-gradient(45deg, #10b981, #059669)" :
                                            index === 2 ? "linear-gradient(45deg, #f59e0b, #d97706)" :
                                                "linear-gradient(45deg, #ef4444, #dc2626)",
                                    color: "white"
                                }}>
                                    <CardContent>
                                        <Typography variant="h6" sx={{mb: 1}}>
                                            {metric.metric}
                                        </Typography>
                                        <Box sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between"
                                        }}>
                                            <Typography variant="h4" sx={{fontWeight: "bold"}}>
                                                {metric.value}
                                            </Typography>
                                            <Box sx={{display: "flex", alignItems: "center"}}>
                                                {metric.trend === "up" ? <TrendingUpIcon/> : <TrendingDownIcon/>}
                                                <Typography variant="body2" sx={{ml: 0.5}}>
                                                    {metric.change}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>

                    <Grid container spacing={3}>
                        {/* Monthly Income Chart */}
                        <Grid size={{xs: 12, md: 8}}>
                            <Card>
                                <CardContent>
                                    <Box sx={{display: "flex", alignItems: "center", mb: 3}}>
                                        <BarChartIcon sx={{mr: 2, color: "#667eea"}}/>
                                        <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                            Aylık Gelir Trendi
                                        </Typography>
                                    </Box>

                                    <Box sx={{mb: 3}}>
                                        {monthlyData.map((data, index) => (
                                            <Box key={index} sx={{mb: 2}}>
                                                <Box sx={{
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "center",
                                                    mb: 1
                                                }}>
                                                    <Typography variant="body2">
                                                        {data.month}
                                                    </Typography>
                                                    <Typography variant="body2" sx={{fontWeight: "bold"}}>
                                                        ₺{data.income.toLocaleString()}
                                                    </Typography>
                                                </Box>
                                                <LinearProgress
                                                    variant="determinate"
                                                    value={(data.income / maxIncome) * 100}
                                                    sx={{
                                                        height: 10,
                                                        borderRadius: 5,
                                                        backgroundColor: "#f0f0f0",
                                                        "& .MuiLinearProgress-bar": {
                                                            borderRadius: 5,
                                                            background: `linear-gradient(45deg, #667eea, #764ba2)`
                                                        }
                                                    }}
                                                />
                                                <Box sx={{display: "flex", justifyContent: "space-between", mt: 0.5}}>
                                                    <Typography variant="caption" color="text.secondary">
                                                        {data.shifts} vardiya
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary">
                                                        {data.hours} saat
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        ))}
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Shift Distribution */}
                        <Grid size={{xs: 12, md: 4}}>
                            <Card>
                                <CardContent>
                                    <Box sx={{display: "flex", alignItems: "center", mb: 3}}>
                                        <BarChartIcon sx={{mr: 2, color: "#667eea"}}/>
                                        <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                            Vardiya Dağılımı
                                        </Typography>
                                    </Box>

                                    {shiftDistribution.map((shift, index) => (
                                        <Box key={index} sx={{mb: 2}}>
                                            <Box sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                mb: 1
                                            }}>
                                                <Box sx={{display: "flex", alignItems: "center"}}>
                                                    <Box
                                                        sx={{
                                                            width: 16,
                                                            height: 16,
                                                            borderRadius: "50%",
                                                            backgroundColor: shift.color,
                                                            mr: 1
                                                        }}
                                                    />
                                                    <Typography variant="body2">
                                                        {shift.type}
                                                    </Typography>
                                                </Box>
                                                <Typography variant="body2" sx={{fontWeight: "bold"}}>
                                                    {shift.count} (%{shift.percentage})
                                                </Typography>
                                            </Box>
                                            <LinearProgress
                                                variant="determinate"
                                                value={shift.percentage}
                                                sx={{
                                                    height: 8,
                                                    borderRadius: 4,
                                                    backgroundColor: "#f0f0f0",
                                                    "& .MuiLinearProgress-bar": {
                                                        borderRadius: 4,
                                                        backgroundColor: shift.color
                                                    }
                                                }}
                                            />
                                        </Box>
                                    ))}
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Group Comparison */}
                        <Grid size={{xs: 12, md: 6}}>
                            <Card>
                                <CardContent>
                                    <Box sx={{display: "flex", alignItems: "center", mb: 3}}>
                                        <GroupIcon sx={{mr: 2, color: "#667eea"}}/>
                                        <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                            Grup İçi Sıralama
                                        </Typography>
                                    </Box>

                                    <List>
                                        {groupComparison.map((doctor, index) => (
                                            <ListItem
                                                key={index}
                                                sx={{
                                                    backgroundColor: doctor.isMe ? "#f0f4ff" : "transparent",
                                                    borderRadius: 2,
                                                    mb: 1
                                                }}
                                            >
                                                <Box sx={{display: "flex", alignItems: "center", width: "100%"}}>
                                                    <Avatar
                                                        sx={{
                                                            width: 40,
                                                            height: 40,
                                                            mr: 2,
                                                            backgroundColor: doctor.isMe ? "#667eea" : "#e0e0e0",
                                                            color: doctor.isMe ? "white" : "#666",
                                                            fontWeight: "bold"
                                                        }}
                                                    >
                                                        {doctor.rank}
                                                    </Avatar>
                                                    <Box sx={{flexGrow: 1}}>
                                                        <Typography variant="body2"
                                                                    sx={{fontWeight: doctor.isMe ? "bold" : "normal"}}>
                                                            {doctor.name}
                                                            {doctor.isMe && (
                                                                <Chip
                                                                    label="Siz"
                                                                    size="small"
                                                                    color="primary"
                                                                    sx={{ml: 1}}
                                                                />
                                                            )}
                                                        </Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {doctor.shifts} vardiya • ₺{doctor.income.toLocaleString()}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </ListItem>
                                        ))}
                                    </List>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Yearly Comparison */}
                        <Grid size={{xs: 12, md: 6}}>
                            <Card>
                                <CardContent>
                                    <Box sx={{display: "flex", alignItems: "center", mb: 3}}>
                                        <CalendarTodayIcon sx={{mr: 2, color: "#667eea"}}/>
                                        <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                            Yıllık Karşılaştırma
                                        </Typography>
                                    </Box>

                                    {yearlyComparison.map((year, index) => (
                                        <Paper
                                            key={index}
                                            sx={{
                                                p: 2,
                                                mb: 2,
                                                backgroundColor: index === 0 ? "#f0f4ff" : "transparent"
                                            }}
                                        >
                                            <Box sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                mb: 1
                                            }}>
                                                <Typography variant="h6" sx={{fontWeight: "bold"}}>
                                                    {year.year}
                                                    {index === 0 && (
                                                        <Chip
                                                            label="Güncel"
                                                            size="small"
                                                            color="primary"
                                                            sx={{ml: 1}}
                                                        />
                                                    )}
                                                </Typography>
                                                <Typography variant="h6" sx={{fontWeight: "bold", color: "#667eea"}}>
                                                    ₺{year.income.toLocaleString()}
                                                </Typography>
                                            </Box>
                                            <Grid container spacing={2}>
                                                <Grid size={{xs: 6}}>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Toplam Vardiya
                                                    </Typography>
                                                    <Typography variant="body1" sx={{fontWeight: "bold"}}>
                                                        {year.shifts}
                                                    </Typography>
                                                </Grid>
                                                <Grid size={{xs: 6}}>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Vardiya Başına
                                                    </Typography>
                                                    <Typography variant="body1" sx={{fontWeight: "bold"}}>
                                                        ₺{year.avgPerShift.toLocaleString()}
                                                    </Typography>
                                                </Grid>
                                            </Grid>
                                        </Paper>
                                    ))}
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Additional Metrics */}
                        <Grid size={12}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" sx={{fontWeight: "bold", mb: 3}}>
                                        Detaylı Analiz
                                    </Typography>

                                    <Grid container spacing={3}>
                                        <Grid size={{xs: 12, sm: 6, md: 3}}>
                                            <Box sx={{textAlign: "center", p: 2}}>
                                                <AccessTimeIcon sx={{fontSize: 40, color: "#667eea", mb: 1}}/>
                                                <Typography variant="h4" sx={{fontWeight: "bold", mb: 1}}>
                                                    856
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    Toplam Çalışma Saati
                                                </Typography>
                                            </Box>
                                        </Grid>
                                        <Grid size={{xs: 12, sm: 6, md: 3}}>
                                            <Box sx={{textAlign: "center", p: 2}}>
                                                <EuroIcon sx={{fontSize: 40, color: "#10b981", mb: 1}}/>
                                                <Typography variant="h4" sx={{fontWeight: "bold", mb: 1}}>
                                                    ₺360
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    Saatlik Ortalama Kazanç
                                                </Typography>
                                            </Box>
                                        </Grid>
                                        <Grid size={{xs: 12, sm: 6, md: 3}}>
                                            <Box sx={{textAlign: "center", p: 2}}>
                                                <CalendarTodayIcon sx={{fontSize: 40, color: "#f59e0b", mb: 1}}/>
                                                <Typography variant="h4" sx={{fontWeight: "bold", mb: 1}}>
                                                    89%
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    Vardiya Devam Oranı
                                                </Typography>
                                            </Box>
                                        </Grid>
                                        <Grid size={{xs: 12, sm: 6, md: 3}}>
                                            <Box sx={{textAlign: "center", p: 2}}>
                                                <TrendingUpIcon sx={{fontSize: 40, color: "#ef4444", mb: 1}}/>
                                                <Typography variant="h4" sx={{fontWeight: "bold", mb: 1}}>
                                                    +15%
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    Yıllık Gelir Artışı
                                                </Typography>
                                            </Box>
                                        </Grid>
                                    </Grid>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </motion.div>
            </Container>
            <Footer/>
        </>
    );
};

export default Statistics;
