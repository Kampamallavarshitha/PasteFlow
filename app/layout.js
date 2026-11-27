
import "./globals.css";

export const metadata = {
    title: "PasteFlow",
    description: "Simple, fast and secure text sharing",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
