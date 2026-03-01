"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Phone, ChevronDown, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { SERVICES, type Service } from "@/data/services"

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Chi Siamo", href: "/chi-siamo" },
    { name: "Diventa Partner", href: "/servizi/business-networking" },
    { name: "Contatti", href: "/contatti" },
]
const splitServices = (services: Service[]) => {
    const half = Math.ceil(services.length / 2);
    return [services.slice(0, half), services.slice(half)];
}

const [serviziCol1, serviziCol2] = splitServices(SERVICES);


export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [megaMenuOpen, setMegaMenuOpen] = useState(false)
    const [mobileServiziOpen, setMobileServiziOpen] = useState(false)
    const pathname = usePathname()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", handleScroll)
        // Initial check
        handleScroll()
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const isServiziActive = pathname.startsWith('/servizi')

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${isScrolled
                    ? "bg-[#0B1220]/95 backdrop-blur-md shadow-md py-4 dark:border-b dark:border-zinc-800"
                    : "bg-transparent py-6"
                    }`}
                onMouseLeave={() => setMegaMenuOpen(false)}
            >
                {/* 3-Column Layout: Logo Left | Text Center | Nav Right */}
                <div className="container mx-auto px-4 md:px-6 flex items-center justify-between relative">

                    {/* Left: Text Logo */}
                    <div className="flex-1 flex justify-start">
                        <Link href="/" className="flex items-center gap-3 z-50 group">
                            <div className="relative h-11 w-11 shrink-0">
                                <Image
                                    src="/logo.svg"
                                    alt="Prime Multiservice"
                                    fill
                                    priority
                                    className="object-contain"
                                />
                            </div>
                            <div className={`text-base md:text-lg xl:text-xl tracking-[0.12em] transition-colors duration-300 ${isScrolled ? "text-white" : "text-[#0B1220]"}`}>
                                <span className="font-extrabold">PRIME</span>
                                <span className={`font-bold ml-1.5 transition-colors ${isScrolled ? 'text-secondary group-hover:text-white' : 'text-primary group-hover:text-[var(--color-secondary-hover)]'}`}>
                                    MULTISERVICE
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Right: Desktop Nav & CTA / Mobile Hamburger */}
                    <div className="flex-1 flex justify-end items-center gap-4 lg:gap-8 max-w-[35%] lg:max-w-none">
                        <nav className="hidden lg:flex items-center gap-8">
                            <ul className="flex items-center gap-8">
                                {/* Home Link */}
                                <li>
                                    <Link
                                        href="/"
                                        className={`inline-flex items-center h-10 px-1 text-sm font-medium leading-none transition-colors duration-300 relative ${isScrolled
                                            ? pathname === "/" ? "text-secondary" : "text-white hover:text-white/80"
                                            : pathname === "/" ? "text-primary" : "text-[#0B1220] hover:text-[var(--color-primary-hover)]"
                                            }`}
                                    >
                                        Home
                                        {pathname === "/" && (
                                            <motion.div
                                                layoutId="navbar-indicator"
                                                className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary"
                                                initial={false}
                                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                            />
                                        )}
                                    </Link>
                                </li>

                                {/* Servizi Mega Menu Trigger */}
                                <li
                                    className="relative flex items-center"
                                    onMouseEnter={() => setMegaMenuOpen(true)}
                                >
                                    <Link
                                        href="/servizi"
                                        className={`inline-flex items-center gap-1.5 h-10 px-1 text-sm font-medium leading-none transition-colors duration-300 relative ${isScrolled
                                            ? isServiziActive ? "text-secondary" : "text-white hover:text-white/80"
                                            : isServiziActive ? "text-primary" : "text-[#0B1220] hover:text-[var(--color-primary-hover)]"
                                            }`}
                                    >
                                        Servizi
                                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${megaMenuOpen ? 'rotate-180' : ''}`} />
                                        {isServiziActive && (
                                            <motion.div
                                                layoutId="navbar-indicator"
                                                className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary"
                                                initial={false}
                                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                            />
                                        )}
                                    </Link>
                                </li>

                                {/* Altri Link */}
                                {navLinks.slice(1).map((link) => {
                                    const isActive = pathname === link.href
                                    return (
                                        <li key={link.name} className="flex items-center">
                                            <Link
                                                href={link.href}
                                                className={`inline-flex items-center h-10 px-1 text-sm font-medium leading-none whitespace-nowrap transition-colors duration-300 relative ${isScrolled
                                                    ? isActive ? "text-secondary" : "text-white hover:text-white/80"
                                                    : isActive ? "text-primary" : "text-[#0B1220] hover:text-[var(--color-primary-hover)]"
                                                    }`}
                                            >
                                                {link.name}
                                                {isActive && (
                                                    <motion.div
                                                        layoutId="navbar-indicator"
                                                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary"
                                                        initial={false}
                                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                                    />
                                                )}
                                            </Link>
                                        </li>
                                    )
                                })}
                            </ul>
                            <div className="hidden lg:block ml-4">
                                <Button asChild className="rounded-full px-6 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5" variant={isScrolled ? "secondary" : "default"}>
                                    <Link href="/contatti?reason=preventivo#form-section">Richiedi un preventivo</Link>
                                </Button>
                            </div>
                        </nav>

                        {/* Mobile Menu Toggle Button */}
                        {!mobileMenuOpen && (
                            <button
                                className={`lg:hidden p-2 -mr-2 transition-colors duration-300 ${isScrolled ? "text-white hover:text-white/80" : "text-[#0B1220] hover:text-[var(--color-primary-hover)]"
                                    }`}
                                onClick={() => setMobileMenuOpen(true)}
                                aria-label="Open menu"
                            >
                                <Menu className="w-6 h-6" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Desktop Mega Menu Dropdown - MOVED OUTSIDE CONTAINER FOR FULL WIDTH */}
                <AnimatePresence>
                    {megaMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="absolute top-full left-0 right-0 max-h-[70vh] overflow-y-auto custom-scrollbar bg-gradient-to-b from-white to-brand-bg/60 border-b border-zinc-100/80 shadow-2xl backdrop-blur-3xl"
                            onMouseEnter={() => setMegaMenuOpen(true)}
                            onMouseLeave={() => setMegaMenuOpen(false)}
                        >
                            <div className="container mx-auto px-4 md:px-6 py-6 relative">
                                <div className="grid grid-cols-1 gap-0 max-w-5xl mx-auto relative">
                                    {/* Linea separatrice verticale con gradiente */}
                                    <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-zinc-200/80 to-transparent" />

                                    {/* Colonna Privati */}
                                    <div className="pr-12">
                                        <div className="grid grid-cols-2 gap-8">
                                            <div>
                                                <div className="flex items-center gap-2 mb-4 px-4">
                                                    <div className="w-1.5 h-6 bg-secondary rounded-full" />
                                                    <span className="text-xs font-bold uppercase tracking-widest text-[#0B1220]/40">Soluzioni Casa & Business</span>
                                                </div>
                                                <div className="space-y-1">
                                                    {serviziCol1.map((item) => (
                                                        <Link
                                                            key={item.slug}
                                                            href={`/servizi/${item.slug}`}
                                                            className="group flex items-start gap-4 p-4 rounded-xl hover:bg-zinc-50 transition-all duration-200"
                                                            onClick={() => setMegaMenuOpen(false)}
                                                        >
                                                            <div className="mt-0.5 w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center text-primary group-hover:bg-[var(--color-secondary-hover)] group-hover:text-white transition-colors duration-200">
                                                                <item.icon className="w-5 h-5" />
                                                            </div>
                                                            <div>
                                                                <div className="text-sm font-bold text-[#0B1220] mb-0.5">{item.title}</div>
                                                                <div className="text-xs text-zinc-500 line-clamp-1">{item.shortDesc}</div>
                                                            </div>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <div className="flex items-center gap-2 mb-4 px-4">
                                                    <div className="w-1.5 h-6 bg-primary rounded-full" />
                                                    <span className="text-xs font-bold uppercase tracking-widest text-[#0B1220]/40">Altre Professioni</span>
                                                </div>
                                                <div className="space-y-1">
                                                    {serviziCol2.map((item) => (
                                                        <Link
                                                            key={item.slug}
                                                            href={`/servizi/${item.slug}`}
                                                            className="group flex items-start gap-4 p-4 rounded-xl hover:bg-zinc-50 transition-all duration-200"
                                                            onClick={() => setMegaMenuOpen(false)}
                                                        >
                                                            <div className="mt-0.5 w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center text-primary group-hover:bg-[var(--color-secondary-hover)] group-hover:text-white transition-colors duration-200">
                                                                <item.icon className="w-5 h-5" />
                                                            </div>
                                                            <div>
                                                                <div className="text-sm font-bold text-[#0B1220] mb-0.5">{item.title}</div>
                                                                <div className="text-xs text-zinc-500 line-clamp-1">{item.shortDesc}</div>
                                                            </div>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Bottom CTA section */}
                                <div className="max-w-5xl mx-auto mt-6 p-4 bg-white/60 backdrop-blur-sm border border-zinc-100 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                                            <Sparkles className="w-5 h-5 text-primary" />
                                        </div>
                                        <p className="text-sm font-medium text-[#0B1220]">
                                            Non trovi quello che cerchi? <span className="text-zinc-500 font-normal hidden sm:inline">Contattaci per una soluzione su misura.</span>
                                        </p>
                                    </div>
                                    <Button asChild size="sm" className="rounded-full px-6 shadow-md hover:shadow-lg transition-all">
                                        <Link href="/contatti?reason=preventivo#form-section" onClick={() => setMegaMenuOpen(false)}>Richiedi consulenza</Link>
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            <AnimatePresence>
                {
                    mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 z-[60] bg-white lg:hidden overflow-y-auto"
                        >
                            <div className="flex flex-col min-h-full">

                                {/* Mobile Menu Header Row */}
                                <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100 bg-white sticky top-0 z-[70] w-full">
                                    <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3">
                                        <div className="relative h-9 w-9 shrink-0">
                                            <Image
                                                src="/logo.svg"
                                                alt="Prime Multiservice"
                                                fill
                                                className="object-contain"
                                            />
                                        </div>
                                        <div className="text-base tracking-[0.12em] text-[#0B1220]">
                                            <span className="font-extrabold">PRIME</span>
                                            <span className="font-bold ml-1.5 text-primary">MULTISERVICE</span>
                                        </div>
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="p-2 -mr-2 text-[#0B1220] hover:text-[var(--color-primary-hover)] transition-colors duration-300"
                                        aria-label="Close menu"
                                    >
                                        <X className="w-8 h-8" />
                                    </button>
                                </div>

                                <ul className="flex flex-col gap-6 text-xl px-6 pt-8 pb-8">
                                    <li>
                                        <Link
                                            href="/"
                                            onClick={() => setMobileMenuOpen(false)}
                                            className={`block font-semibold ${pathname === "/" ? "text-primary" : "text-[#0B1220]"}`}
                                        >
                                            Home
                                        </Link>
                                    </li>

                                    {/* Mobile Accordion per Servizi */}
                                    <li className="border-y border-zinc-100 py-2">
                                        <button
                                            className={`flex items-center justify-between w-full font-semibold ${isServiziActive ? "text-primary" : "text-[#0B1220]"}`}
                                            onClick={() => setMobileServiziOpen(!mobileServiziOpen)}
                                        >
                                            <span>Servizi</span>
                                            <ChevronDown className={`w-5 h-5 transition-transform ${mobileServiziOpen ? 'rotate-180' : ''}`} />
                                        </button>

                                        <AnimatePresence>
                                            {mobileServiziOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="overflow-hidden mt-4 space-y-6"
                                                >
                                                    <div className="pl-4 border-l-2 border-zinc-100">
                                                        <p className="text-sm font-bold text-zinc-400 mb-3 uppercase tracking-wider">Servizi Principali</p>
                                                        <ul className="space-y-3">
                                                            {serviziCol1.map(s => (
                                                                <li key={s.slug}>
                                                                    <Link
                                                                        href={`/servizi/${s.slug}`}
                                                                        onClick={() => setMobileMenuOpen(false)}
                                                                        className="text-base text-zinc-600 flex items-center gap-2"
                                                                    >
                                                                        <s.icon className="w-4 h-4 text-zinc-400" />
                                                                        {s.title}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div className="pl-4 border-l-2 border-zinc-100">
                                                        <p className="text-sm font-bold text-zinc-400 mb-3 uppercase tracking-wider">Altri Servizi</p>
                                                        <ul className="space-y-3">
                                                            {serviziCol2.map(s => (
                                                                <li key={s.slug}>
                                                                    <Link
                                                                        href={`/servizi/${s.slug}`}
                                                                        onClick={() => setMobileMenuOpen(false)}
                                                                        className="text-base text-zinc-600 flex items-center gap-2"
                                                                    >
                                                                        <s.icon className="w-4 h-4 text-zinc-400" />
                                                                        {s.title}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div className="pl-4 pt-2">
                                                        <Link
                                                            href="/servizi"
                                                            onClick={() => setMobileMenuOpen(false)}
                                                            className="text-base font-medium text-secondary"
                                                        >
                                                            Vedi tutti i servizi &rarr;
                                                        </Link>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </li>

                                    {navLinks.slice(1).map((link) => (
                                        <li key={link.name}>
                                            <Link
                                                href={link.href}
                                                onClick={() => setMobileMenuOpen(false)}
                                                className={`block font-semibold ${pathname === link.href ? "text-primary" : "text-[#0B1220]"}`}
                                            >
                                                {link.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-8 pt-8 border-t border-zinc-100">
                                    <Button asChild className="w-full rounded-full gap-2" size="lg">
                                        <Link href="/contatti" onClick={() => setMobileMenuOpen(false)}>
                                            <Phone className="w-5 h-5" />
                                            <span>Richiedi contatto immediato</span>
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    )
                }
            </AnimatePresence >
        </>
    )
}
