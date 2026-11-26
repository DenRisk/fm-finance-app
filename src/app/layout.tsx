import type {Metadata} from "next";
import "./globals.css";
import Sidebar from '@/components/layout/Sidebar'
import BottomNavigation from '@/components/layout/BottomNavigation'
import {Public_Sans} from 'next/font/google'
import ReactQueryProvider from '../util/ReactQueryProvider'
import {DataProvider} from '../util/DataContext'
import {asset} from '../util/asset'


export const metadata: Metadata = {
    title: "Personal Finance App",
    description: "Overview of balance, transactions, budgets, savings pots and recurring bills.",
    icons: {icon: asset('/images/favicon.ico')},
};


const sans = Public_Sans({
    subsets: ['latin'],
    variable: '--font-sans',
})

export default function RootLayout({children}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
        <body className={`${sans.variable} font-sans`}>
        <div className="flex flex-col lg:flex-row min-h-screen">
            {/* Desktop Sidebar */}
            <aside className="hidden xl:block h-dvh shrink-0 sticky top-0">
                <Sidebar/>
            </aside>
            {/* Main Content */}
            <main className="w-full max-w-[1440px] mx-auto px-4 md:px-10 pt-8 pb-28 md:pb-36 xl:pb-8">
                <ReactQueryProvider>
                    <DataProvider>
                        {children}
                    </DataProvider>
                </ReactQueryProvider>
            </main>
            {/* Mobile Navigation */}
            <nav aria-label='Main' className="block xl:hidden basis-full w-full fixed bottom-0 z-10">
                <BottomNavigation/>
            </nav>
        </div>
        </body>
        </html>
    );
}
