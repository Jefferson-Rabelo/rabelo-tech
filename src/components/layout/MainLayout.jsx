
import Navbar from "../Navbar";
import Footer from "../Footer";
import WhatsappButton from "../WhatsappButton";

function MainLayout({ children }) {
    return (
        <>
            <Navbar />

            {children}

            <Footer />

            <WhatsappButton />
        </>
    );
}

export default MainLayout;
