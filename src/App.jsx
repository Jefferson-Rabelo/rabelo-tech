
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Sobre from "./components/Sobre";
import MainLayout from "./components/layout/MainLayout";

function App() {
    return (
        <BrowserRouter>
            <MainLayout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/sobre" element={<Sobre />} />
                </Routes>
            </MainLayout>
        </BrowserRouter>
    );
}

export default App;
