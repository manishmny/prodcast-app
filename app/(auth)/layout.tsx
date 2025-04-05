import { Toaster } from "sonner";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="relative ">
            <main className="bg-black-3">
                <Toaster />
                {children}
            </main>
        </div>
    );
}
