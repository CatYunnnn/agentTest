import Sidebar from "@/components/Sidebar";
import "./globals.css";

export const metadata = {
  title: "Frontend Portfolio",
  description: "Building digital products, brands, and experiences.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="bg-glow" />
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 ml-64 min-h-screen">
            <div className="max-w-7xl mx-auto px-8 py-12 lg:px-12">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
