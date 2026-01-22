import { useState } from 'react'
import { Link } from 'react-router-dom'
import { IconMenu, IconClose, IconChevronDown } from './Icons'

export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [liverMapOpen, setLiverMapOpen] = useState(false)

    return (
        <header className="fixed top-0 w-full bg-white/90 backdrop-blur-xs border-b border-gray-200 z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <div className="text-primary-600">
                            <svg viewBox="0 0 32 32" className="w-8 h-8" fill="currentColor">
                                <path d="M16 2C8.27 2 2 8.27 2 16s6.27 14 14 14 14-6.27 14-14S23.73 2 16 2zm0 25c-6.08 0-11-4.92-11-11S9.92 5 16 5s11 4.92 11 11-4.92 11-11 11z" />
                            </svg>
                        </div>
                        <span className="hidden md:inline font-bold text-lg text-primary-600">Liver Workbench</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        <Link to="/about" className="text-gray-700 hover:text-primary-600 text-sm font-medium transition">About</Link>

                        {/* Liver Map Dropdown */}
                        <div className="relative group">
                            <button className="flex items-center gap-1 text-gray-700 hover:text-primary-600 text-sm font-medium transition">
                                Liver Map
                                <IconChevronDown />
                            </button>
                            <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-200">
                                <Link to="/liver-map/anatomical" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-lg">Anatomical</Link>
                                <Link to="/liver-map/cell" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 last:rounded-b-lg">Cell Maps</Link>
                            </div>
                        </div>

                        <Link to="/data-model" className="text-gray-700 hover:text-primary-600 text-sm font-medium transition">Data Model</Link>
                        <Link to="/diseases" className="text-gray-700 hover:text-primary-600 text-sm font-medium transition">Diseases</Link>
                        <Link to="/datasets" className="text-gray-700 hover:text-primary-600 text-sm font-medium transition">Datasets</Link>
                        <Link to="/use-cases" className="text-gray-700 hover:text-primary-600 text-sm font-medium transition">Use Cases</Link>
                        <Link to="/outreach" className="text-gray-700 hover:text-primary-600 text-sm font-medium transition">Outreach</Link>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden text-gray-700"
                    >
                        {mobileOpen ? <IconClose /> : <IconMenu />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileOpen && (
                    <nav className="md:hidden border-t border-gray-200 py-4 space-y-3">
                        <Link to="/about" onClick={() => setMobileOpen(false)} className="block text-gray-700 hover:text-primary-600 py-2">About</Link>

                        <div>
                            <button
                                onClick={() => setLiverMapOpen(!liverMapOpen)}
                                className="flex items-center gap-2 text-gray-700 hover:text-primary-600 py-2"
                            >
                                Liver Map
                                <IconChevronDown />
                            </button>
                            {liverMapOpen && (
                                <div className="pl-4 space-y-2">
                                    <Link to="/liver-map/anatomical" onClick={() => setMobileOpen(false)} className="block text-gray-700 hover:text-primary-600 py-1">Anatomical</Link>
                                    <Link to="/liver-map/cell" onClick={() => setMobileOpen(false)} className="block text-gray-700 hover:text-primary-600 py-1">Cell Maps</Link>
                                </div>
                            )}
                        </div>

                        <Link to="/data-model" onClick={() => setMobileOpen(false)} className="block text-gray-700 hover:text-primary-600 py-2">Data Model</Link>
                        <Link to="/diseases" onClick={() => setMobileOpen(false)} className="block text-gray-700 hover:text-primary-600 py-2">Diseases</Link>
                        <Link to="/datasets" onClick={() => setMobileOpen(false)} className="block text-gray-700 hover:text-primary-600 py-2">Datasets</Link>
                        <Link to="/use-cases" onClick={() => setMobileOpen(false)} className="block text-gray-700 hover:text-primary-600 py-2">Use Cases</Link>
                        <Link to="/outreach" onClick={() => setMobileOpen(false)} className="block text-gray-700 hover:text-primary-600 py-2">Outreach</Link>
                    </nav>
                )}
            </div>
        </header>
    )
}
