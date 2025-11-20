import "./globals.css";

export const metadata = {
  title: "Heelo",
  description: "A friendly greeting from agentic-0634c6c4"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
