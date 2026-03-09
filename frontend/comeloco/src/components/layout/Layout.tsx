import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import "./Layout.css";
export default function Layout() {
  return (
    <>
      <Header />
      <main style={{ minHeight: "80vh" }}>
        <Outlet/>
      </main>
      <Footer />
    </>
  );
}
