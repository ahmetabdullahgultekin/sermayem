import {BrowserRouter} from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRoutes from "./routes/AppRoutes";
import "./App.css";

const App = () => {
    return (
        <BrowserRouter>
            <div className="app">
                <Navbar/>
                <main className="app-content">
                    <AppRoutes/>
                </main>
                <Footer/>
            </div>
        </BrowserRouter>
    );
};

export default App;