import "./globals.css";

export const metadata = {
  title: "UK Medical Consulting for Chinese Clients",
  description:
    "Consulting and administrative services for Chinese patients seeking access to UK doctors and medical services."
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh">
      <body>{children}</body>
    </html>
  );
}

