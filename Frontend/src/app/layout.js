import "./globals.css";

export const metadata = {
  title: "My Next.js App",
  description: "A basic Next.js + React setup",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

