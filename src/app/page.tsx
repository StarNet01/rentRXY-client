import Footer from "@/modules/landing/layouts/Footer";
import Header from "@/modules/landing/layouts/Header";
import Home from "@/modules/landing/pages/Home";
import Main from "@/modules/landing/pages/Main";
import { Button, Divider } from "@mui/material";

export default function Page() {
  return (
    <>
      <Header />
      <Main />
      <Footer />
    </>
  );
}
