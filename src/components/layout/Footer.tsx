import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-[#0B1220] text-white pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand Col */}
                    <div className="flex flex-col gap-4">
                        <Link href="/" className="inline-block w-fit">
                            <div className="bg-white rounded-[16px] px-6 py-5 shadow-[0_10px_25px_rgba(1,67,117,0.15)] flex items-center justify-center transition-transform hover:-translate-y-1 duration-300">
                                <Image
                                    src="/logo.svg"
                                    alt="Prime Multiservice Logo"
                                    width={120}
                                    height={27}
                                    className="w-[120px] h-auto"
                                />
                            </div>
                        </Link>
                        <p className="text-zinc-400 text-sm leading-relaxed max-w-xs mt-2">
                            Soluzioni professionali multiservizio per privati e aziende. Qualità, affidabilità e competenza al tuo servizio.
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                            <a href="https://www.facebook.com/profile.php?id=61559323392571" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-primary-hover)] transition-colors">
                                <Facebook className="w-5 h-5" />
                                <span className="sr-only">Facebook</span>
                            </a>
                            <a href="https://www.instagram.com/prime_multiservicenova/" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-primary-hover)] transition-colors">
                                <Instagram className="w-5 h-5" />
                                <span className="sr-only">Instagram</span>
                            </a>
                            <a href="https://www.linkedin.com/company/112183905/admin/dashboard/" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-primary-hover)] transition-colors">
                                <Linkedin className="w-5 h-5" />
                                <span className="sr-only">LinkedIn</span>
                            </a>
                        </div>
                    </div>

                    {/* Links Col 1 */}
                    <div>
                        <h3 className="font-semibold text-lg mb-6 text-white">Esplora</h3>
                        <ul className="flex flex-col gap-3 text-sm text-zinc-400">
                            <li><Link href="/" className="hover:text-[#1E99EE] transition-colors">Home</Link></li>
                            <li><Link href="/chi-siamo" className="hover:text-[#1E99EE] transition-colors">Chi Siamo</Link></li>
                            <li><Link href="/servizi" className="hover:text-[#1E99EE] transition-colors">I Nostri Servizi</Link></li>
                            <li><Link href="/servizi/business-networking" className="hover:text-[#1E99EE] transition-colors">Diventa Partner</Link></li>
                            <li><Link href="/contatti" className="hover:text-[#1E99EE] transition-colors">Contatti</Link></li>
                        </ul>
                    </div>

                    {/* Links Col 2 */}
                    <div>
                        <h3 className="font-semibold text-lg mb-6 text-white">Note Legali</h3>
                        <ul className="flex flex-col gap-3 text-sm text-zinc-400">
                            <li><Link href="/privacy-policy" className="hover:text-[#1E99EE] transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/cookie-policy" className="hover:text-[#1E99EE] transition-colors">Cookie Policy</Link></li>
                            <li><Link href="/termini-e-condizioni" className="hover:text-[#1E99EE] transition-colors">Termini e Condizioni</Link></li>
                        </ul>
                    </div>

                    {/* Contact Col */}
                    <div>
                        <h3 className="font-semibold text-lg mb-6 text-white">Contatti</h3>
                        <ul className="flex flex-col gap-4 text-sm text-zinc-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                                <span className="leading-[1.6]">Via Giuseppe Garibaldi 30, Nova Milanese 20834</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                                <a href="tel:0362287365" className="hover:text-[#1E99EE] transition-colors leading-[1.6]">0362 287365</a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                                <a href="mailto:info@primemultiservice.it" className="hover:text-[#1E99EE] transition-colors leading-[1.6]">info@primemultiservice.it</a>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
                    <p>&copy; {currentYear} Prime Multiservice s.r.l.s. Tutti i diritti riservati.</p>
                    <p>P.IVA 14552310964</p>
                </div>
            </div>
        </footer>
    )
}
