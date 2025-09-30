import "./globals.css";

export const metadata = {
  title: "kozi AI — AI Agents for Rwanda's Healthcare",
  description: "kozi AI builds intelligent agents for supply chain, diagnostics, scheduling, telemedicine and analytics."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-800 antialiased">{children}</body>
    </html>
  );
}
