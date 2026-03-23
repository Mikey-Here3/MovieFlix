import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background transition-colors duration-300">
        {children}
      </main>
      <Footer />
    </>
  );
}
