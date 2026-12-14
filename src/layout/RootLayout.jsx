import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const RootLayout = () => {
  const location = useLocation();

  return (
    <div className="font-sans bg-paper">
      <Navbar />
      <main className="relative">
        <div key={location.pathname} className="ct-route-enter"><Outlet /></div>
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
};

export default RootLayout;