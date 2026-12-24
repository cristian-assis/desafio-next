import Footer from "@/components/Home/Footer";
import Navbar from "@/components/Home/Navbar";

export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <>
        <Navbar />
        {children}
        <Footer />
      </>
    );
  }