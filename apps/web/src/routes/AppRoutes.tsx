import {Navigate, Route, Routes} from "react-router-dom";
import {useAuth} from "../hooks/useAuth";
import LoginPage from "../pages/Login";
import RegisterPage from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import ProfilePage from "../pages/Profile";
import NotFoundPage from "../pages/NotFound";
import Home from "../pages/Home.tsx";
import ShiftSelection from "../pages/ShiftSelection";
import DailyEarnings from "../pages/DailyEarnings";
import MonthlyEarnings from "../pages/MonthlyEarnings";
import Statistics from "../pages/Statistics";
import GroupOverview from "../pages/GroupOverview";
import InboxPage from "../pages/InboxPage";
import ExportPage from "../pages/ExportPage";
import DeductionManagement from "../pages/DeductionManagement";
import AnnouncementsPage from "../pages/AnnouncementsPage";
import GroupSettings from "../pages/GroupSettings";

const AppRoutes = () => {
    const {user, loading} = useAuth();

    if (loading) return <div>Yükleniyor...</div>;

    return (
        <Routes>
            {/* Auth gerektirmeyen */}
            <Route path="/" element={<Navigate to="/home"/>}/>
            <Route path="/home" element={<Home/>}/>
            <Route path="/login" element={<LoginPage/>}/>
            <Route path="/register" element={<RegisterPage/>}/>

            {/* Auth gerektiren - Ana Dashboard */}
            <Route
                path="/dashboard"
                element={user ? <Dashboard/> : <Navigate to="/login"/>}
            />

            {/* Auth gerektiren - Profil */}
            <Route
                path="/profile"
                element={user ? <ProfilePage/> : <Navigate to="/login"/>}
            />

            {/* Auth gerektiren - Vardiya Yönetimi */}
            <Route
                path="/shift-selection"
                element={user ? <ShiftSelection/> : <Navigate to="/login"/>}
            />

            {/* Auth gerektiren - Kazanç Sayfaları */}
            <Route
                path="/daily-earnings"
                element={user ? <DailyEarnings/> : <Navigate to="/login"/>}
            />
            <Route
                path="/monthly-earnings"
                element={user ? <MonthlyEarnings/> : <Navigate to="/login"/>}
            />

            {/* Auth gerektiren - İstatistikler */}
            <Route
                path="/statistics"
                element={user ? <Statistics/> : <Navigate to="/login"/>}
            />

            {/* Auth gerektiren - Grup Yönetimi */}
            <Route
                path="/group"
                element={user ? <GroupOverview/> : <Navigate to="/login"/>}
            />
            <Route
                path="/groups"
                element={user ? <GroupOverview/> : <Navigate to="/login"/>}
            />
            <Route
                path="/group-overview"
                element={user ? <GroupOverview/> : <Navigate to="/login"/>}
            />
            <Route
                path="/group-settings"
                element={user ? <GroupSettings/> : <Navigate to="/login"/>}
            />

            {/* Auth gerektiren - Mesajlaşma */}
            <Route
                path="/inbox"
                element={user ? <InboxPage/> : <Navigate to="/login"/>}
            />

            {/* Auth gerektiren - Duyurular */}
            <Route
                path="/announcements"
                element={user ? <AnnouncementsPage/> : <Navigate to="/login"/>}
            />

            {/* Auth gerektiren - Dışa Aktarma */}
            <Route
                path="/export"
                element={user ? <ExportPage/> : <Navigate to="/login"/>}
            />

            {/* Auth gerektiren - Kesinti Yönetimi */}
            <Route
                path="/deduction-management"
                element={user ? <DeductionManagement/> : <Navigate to="/login"/>}
            />

            {/* 404 Sayfası */}
            <Route path="*" element={<NotFoundPage/>}/>
        </Routes>
    );
};

export default AppRoutes;