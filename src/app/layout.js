import "./globals.css";

export const metadata = {
  title: "Aditya Sanwal | Full Stack Developer",
  description: "Portfolio of Aditya Sanwal, a Full Stack Developer specializing in modern web technologies.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
