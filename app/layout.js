import "./globals.css";

export const metadata = {
  title: "LinkCard Pro",
  description: "Premium link in bio template",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
