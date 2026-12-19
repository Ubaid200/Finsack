
import { Plus_Jakarta_Sans } from "next/font/google";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});


export const metadata = {
  title: "Finsack - Best Loan Solutions",
  description: "Best loan solutions",
   icons: {
    icon: "/logos.svg",
  },
};
const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    var isDark = saved === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
     <html lang="en" className={plusJakarta.variable} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col font-sans antialiased bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
