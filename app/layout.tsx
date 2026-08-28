import type { Metadata } from "next"
import { Inter, Geist } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { MobileCallButton } from "@/components/layout/MobileCallButton"
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "DigB HOME - Lodging & Boarding | Brajarajnagar, Jharsuguda",
  description: "Stay comfortably, celebrate beautifully, and dine deliciously at DigB HOME. Premium lodging, event spaces, and food services in Swati Complex, Gandhi Chowk, Brajarajnagar.",
  openGraph: {
    title: "DigB HOME - Lodging & Boarding",
    description: "Premium lodging, event spaces, and food services in Brajarajnagar.",
    type: "website",
    locale: "en_IN",
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <MobileCallButton />
        </ThemeProvider>
      </body>
    </html>
  )
}
