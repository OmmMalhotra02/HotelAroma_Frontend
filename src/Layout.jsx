import React from 'react'
import { Outlet } from 'react-router-dom'
import { NavBar } from './components/NavBar'
import { Footer } from './components/Footer'

function Layout() {
    return (
        <>
            <header className="fixed top-0 left-0 w-full z-50 bg-transparent">
                <NavBar />
            </header>

            <main className="-mt-6 lg:-mt-6">
                <Outlet />
            </main>

            <footer className="mt-12">
                <Footer />
            </footer>
        </>
    )
}

export default Layout
