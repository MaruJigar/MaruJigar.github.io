import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { Agentation } from "agentation";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: "Jigar Maru | Project Manager & Software Analyst",
  description:
    "Portfolio of Jigar Maru — Project Manager and Software Analyst based in Jamnagar, Gujarat. Experienced in leading high-budget projects, managing cross-functional teams, and delivering on-time results across diverse industries.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`
          ${barlow.variable}
          ${barlowCondensed.variable}
          antialiased
        `}
      >
        {children}
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
