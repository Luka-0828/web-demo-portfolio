import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Airi Creative",
  description: "Soft & aesthetic web design studio.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#F7EDEB] text-[#3A3A3A]">
        {/* NAVBAR */}
        <nav className="w-full border-b border-[#E0B5C4] bg-[#FFF9F5] h-16 flex items-center backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-6 flex items-center justify-between w-full">
            <h1 className="text-[22px] font-semibold tracking-wide">
              Airi Creative
            </h1>

            <div className="flex gap-6 text-[#4A4A4A] font-medium">
              <a href="/" className="hover:opacity-70">Home</a>
              <a href="/about" className="hover:opacity-70">About</a>
              <a href="/services" className="hover:opacity-70">Services</a>
              <a href="/work" className="hover:opacity-70">Work</a>
              <a href="/contact" className="hover:opacity-70">Contact</a>
            </div>
          </div>
        </nav>

        {/* MAIN */}
        <main className="min-h-[80vh] px-6">{children}</main>

        {/* FOOTER */}
        <footer className="w-full py-6 border-t border-[#E0B5C4] text-center text-sm bg-[#FFF9F5]">
          © 2025 Airi Creative – Soft / Modern / Aesthetic
        </footer>
      </body>
    </html>
  );
}