"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Loader2, CheckCircle2, AlertCircle, Building2, User, ChevronDown, X } from "lucide-react"
import Link from "next/link"
import { type LeadData } from "@/lib/submitLead"

const ALL_SERVICES = [
    "Energia e Gas",
    "Telefonia Fissa e Mobile",
    "Centro Dati Contabili – Associato CAF",
    "Prestiti e Mutui",
    "Noleggio Lungo Termine",
    "Consulenza Legale",
    "Business Networking",
    "Assistenza Domiciliare alla Persona",
    "Assistenza PC e Notebook",
    "Altro",
]

interface ContactFormProps {
    source?: string;
}

export function ContactForm({ source }: ContactFormProps = {}) {
    const [type, setType] = useState<"privati" | "aziende">("privati")
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
    const [errorMessage, setErrorMessage] = useState("")
    const [selectedServices, setSelectedServices] = useState<string[]>([])
    const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false)
    const [servicesError, setServicesError] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    const [formData, setFormData] = useState({
        // Privati
        firstName: "",
        lastName: "",
        codiceFiscale: "",
        // Aziende
        ragioneSociale: "",
        partitaIva: "",
        sedeLegale: "",
        // Shared
        phone: "",
        email: "",
        message: "",
        privacyAccepted: false,
        honeypot: "",
    })

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleOutside(e: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setServicesDropdownOpen(false)
            }
        }
        document.addEventListener("mousedown", handleOutside)
        return () => document.removeEventListener("mousedown", handleOutside)
    }, [])

    const toggleService = (service: string) => {
        setServicesError(false)
        setSelectedServices(prev =>
            prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
        )
    }

    const removeService = (service: string) => {
        setSelectedServices(prev => prev.filter(s => s !== service))
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type: inputType } = e.target
        const val = inputType === "checkbox" ? (e.target as HTMLInputElement).checked : value
        setFormData(prev => ({ ...prev, [name]: val }))
    }

    const resetForm = () => {
        setFormData({
            firstName: "", lastName: "", codiceFiscale: "",
            ragioneSociale: "", partitaIva: "", sedeLegale: "",
            phone: "", email: "", message: "", privacyAccepted: false, honeypot: ""
        })
        setSelectedServices([])
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (formData.honeypot) return

        if (selectedServices.length === 0) {
            setServicesError(true)
            return
        }

        setStatus("loading")
        setErrorMessage("")

        const payload: LeadData = {
            type,
            services: selectedServices,
            phone: formData.phone,
            email: formData.email,
            message: formData.message,
            privacyAccepted: formData.privacyAccepted,
            pagePath: window.location.pathname,
            createdAt: new Date().toISOString(),
            userAgent: navigator.userAgent,
        }

        if (type === "privati") {
            payload.firstName = formData.firstName
            payload.lastName = formData.lastName
            payload.codiceFiscale = formData.codiceFiscale
        } else {
            payload.ragioneSociale = formData.ragioneSociale
            payload.partitaIva = formData.partitaIva
            payload.sedeLegale = formData.sedeLegale
        }

        try {
            const res = await fetch("/api/lead", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            })

            const data = await res.json()

            if (res.ok && data.ok) {
                setStatus("success")
                resetForm()
            } else {
                console.error("Errore completo dal server proxy Next.js / Google Apps Script:", data)
                setStatus("error")
                setErrorMessage(`Invio non riuscito: ${data.error || "Errore di comunicazione"}`)
            }
        } catch (error) {
            console.error("Errore irreversibile lato client durante fetch('/api/lead'):", error)
            setStatus("error")
            setErrorMessage(`Invio non riuscito: Errore di connessione al proxy. Riprova tra poco.`)
        }
    }

    if (status === "success") {
        return (
            <div className="bg-green-50/50 border border-green-200 rounded-3xl p-8 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-green-900 mb-2">Richiesta inviata!</h3>
                <p className="text-green-700">Ti ricontatteremo al più presto.</p>
                <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-sm font-semibold text-green-600 hover:text-green-800 transition-colors"
                >
                    Invia un&apos;altra richiesta
                </button>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 md:p-10 border border-zinc-100 shadow-xl shadow-zinc-200/40 relative overflow-hidden transition-all duration-300">
            {/* Soft Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-bl-[100px] -z-10 blur-3xl pointer-events-none transition-colors" />

            {/* Segmented Control */}
            <div className="flex bg-zinc-100/70 p-1 rounded-full mb-10 relative w-full sm:w-fit mx-auto border border-zinc-200">
                <button
                    type="button"
                    onClick={() => setType("privati")}
                    className={`relative z-10 flex items-center justify-center gap-2 flex-1 sm:px-8 sm:min-w-[140px] py-2.5 rounded-full text-sm font-bold transition-colors duration-200 ${type === "privati" ? "text-primary" : "text-zinc-500 hover:text-zinc-700"}`}
                >
                    {type === "privati" && (
                        <motion.div
                            layoutId="toggle-thumb"
                            className="absolute inset-0 bg-white/80 backdrop-blur-md shadow-sm rounded-full -z-10 border border-zinc-200/50"
                            transition={{ type: "spring", stiffness: 450, damping: 36 }}
                        />
                    )}
                    <User className="w-4 h-4" /> Privati
                </button>
                <button
                    type="button"
                    onClick={() => setType("aziende")}
                    className={`relative z-10 flex items-center justify-center gap-2 flex-1 sm:px-8 sm:min-w-[140px] py-2.5 rounded-full text-sm font-bold transition-colors duration-200 ${type === "aziende" ? "text-primary" : "text-zinc-500 hover:text-zinc-700"}`}
                >
                    {type === "aziende" && (
                        <motion.div
                            layoutId="toggle-thumb"
                            className="absolute inset-0 bg-white/80 backdrop-blur-md shadow-sm rounded-full -z-10 border border-zinc-200/50"
                            transition={{ type: "spring", stiffness: 450, damping: 36 }}
                        />
                    )}
                    <Building2 className="w-4 h-4" /> Aziende
                </button>
            </div>

            <div className="flex flex-col gap-5 md:gap-6">
                {/* Cross-fade container with Grid overlay trick for zero layout shift */}
                <div className="grid" style={{ gridTemplateAreas: "'form'" }}>
                    <AnimatePresence>
                        {type === "privati" && (
                            <motion.div
                                key="privati"
                                style={{ gridArea: "form" }}
                                initial={{ opacity: 0, filter: "blur(2px)", scale: 0.99 }}
                                animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                                exit={{ opacity: 0, filter: "blur(2px)", scale: 0.99 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 w-full"
                            >
                                <div>
                                    <label htmlFor="firstName" className="block text-sm font-semibold text-brand-text mb-1.5">Nome *</label>
                                    <input
                                        type="text" id="firstName" name="firstName" required value={formData.firstName} onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-slate-900 placeholder:text-slate-400 caret-slate-900"
                                        placeholder="Es. Mario"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="lastName" className="block text-sm font-semibold text-brand-text mb-1.5">Cognome *</label>
                                    <input
                                        type="text" id="lastName" name="lastName" required value={formData.lastName} onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-slate-900 placeholder:text-slate-400 caret-slate-900"
                                        placeholder="Es. Rossi"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label htmlFor="codiceFiscale" className="block text-sm font-semibold text-brand-text mb-1.5">Codice Fiscale</label>
                                    <input
                                        type="text" id="codiceFiscale" name="codiceFiscale" value={formData.codiceFiscale} onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-slate-900 placeholder:text-slate-400 caret-slate-900 uppercase"
                                        placeholder="Es. RSSMRA80A01H501U"
                                    />
                                </div>
                            </motion.div>
                        )}
                        {type === "aziende" && (
                            <motion.div
                                key="aziende"
                                style={{ gridArea: "form" }}
                                initial={{ opacity: 0, filter: "blur(2px)", scale: 0.99 }}
                                animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                                exit={{ opacity: 0, filter: "blur(2px)", scale: 0.99 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 w-full"
                            >
                                <div className="md:col-span-2">
                                    <label htmlFor="ragioneSociale" className="block text-sm font-semibold text-brand-text mb-1.5">Ragione Sociale *</label>
                                    <input
                                        type="text" id="ragioneSociale" name="ragioneSociale" required value={formData.ragioneSociale} onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-slate-900 placeholder:text-slate-400 caret-slate-900"
                                        placeholder="Es. Azienda S.r.l."
                                    />
                                </div>
                                <div>
                                    <label htmlFor="partitaIva" className="block text-sm font-semibold text-brand-text mb-1.5">Partita IVA *</label>
                                    <input
                                        type="text" id="partitaIva" name="partitaIva" required value={formData.partitaIva} onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-slate-900 placeholder:text-slate-400 caret-slate-900"
                                        placeholder="Es. 12345678901"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="sedeLegale" className="block text-sm font-semibold text-brand-text mb-1.5">Sede Legale</label>
                                    <input
                                        type="text" id="sedeLegale" name="sedeLegale" value={formData.sedeLegale} onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-slate-900 placeholder:text-slate-400 caret-slate-900"
                                        placeholder="Es. Via Roma 1, Milano"
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Shared Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                    <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-brand-text mb-1.5">Telefono *</label>
                        <input
                            type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange}
                            className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-slate-900 placeholder:text-slate-400 caret-slate-900"
                            placeholder="Es. 333 1234567"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-brand-text mb-1.5">Email *</label>
                        <input
                            type="email" id="email" name="email" required value={formData.email} onChange={handleChange}
                            className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-slate-900 placeholder:text-slate-400 caret-slate-900"
                            placeholder="Es. mario@mail.com"
                        />
                    </div>

                    {/* Multi-Select Services */}
                    <div className="md:col-span-2" ref={dropdownRef}>
                        <label className="block text-sm font-semibold text-brand-text mb-1.5">
                            Servizi di interesse *
                        </label>
                        {/* Trigger button */}
                        <button
                            type="button"
                            onClick={() => setServicesDropdownOpen(v => !v)}
                            className={`w-full px-4 py-3 bg-white border rounded-xl text-slate-900 text-left flex items-center justify-between gap-2 transition-all focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary ${servicesError ? "border-red-400 bg-red-50/30" : servicesDropdownOpen ? "border-secondary" : "border-zinc-200"}`}
                        >
                            <div className="flex flex-wrap gap-1.5 flex-1 min-h-[20px]">
                                {selectedServices.length === 0 ? (
                                    <span className="text-slate-400 text-sm">Seleziona uno o più servizi</span>
                                ) : (
                                    selectedServices.map(s => (
                                        <span
                                            key={s}
                                            className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-secondary/10 text-secondary text-xs font-semibold rounded-full"
                                        >
                                            {s}
                                            <span
                                                role="button"
                                                tabIndex={0}
                                                aria-label={`Rimuovi ${s}`}
                                                onClick={e => { e.stopPropagation(); removeService(s) }}
                                                onKeyDown={e => { if (e.key === "Enter") { e.stopPropagation(); removeService(s) } }}
                                                className="cursor-pointer hover:text-red-500 transition-colors"
                                            >
                                                <X className="w-3 h-3" />
                                            </span>
                                        </span>
                                    ))
                                )}
                            </div>
                            <ChevronDown className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform duration-200 ${servicesDropdownOpen ? "rotate-180" : ""}`} />
                        </button>

                        {/* Dropdown panel */}
                        <AnimatePresence>
                            {servicesDropdownOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -4, scale: 0.99 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -4, scale: 0.99 }}
                                    transition={{ duration: 0.15, ease: "easeOut" }}
                                    className="absolute z-50 mt-1 w-full bg-white border border-zinc-200 rounded-xl shadow-xl shadow-zinc-200/60 overflow-hidden"
                                    style={{ left: 0 }}
                                >
                                    <ul className="py-1 max-h-64 overflow-y-auto">
                                        {ALL_SERVICES.map(service => {
                                            const checked = selectedServices.includes(service)
                                            return (
                                                <li key={service}>
                                                    <button
                                                        type="button"
                                                        onClick={() => toggleService(service)}
                                                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors ${checked ? "bg-secondary/5 text-secondary font-semibold" : "text-zinc-700 hover:bg-zinc-50"}`}
                                                    >
                                                        <span className={`w-4 h-4 shrink-0 rounded border-2 flex items-center justify-center transition-colors ${checked ? "bg-secondary border-secondary" : "border-zinc-300"}`}>
                                                            {checked && <CheckCircle2 className="w-2.5 h-2.5 text-white" />}
                                                        </span>
                                                        {service}
                                                    </button>
                                                </li>
                                            )
                                        })}
                                    </ul>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Validation error */}
                        {servicesError && (
                            <motion.p
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-1.5 text-xs text-red-500 font-medium"
                            >
                                Seleziona almeno un servizio.
                            </motion.p>
                        )}
                    </div>

                    <div className="md:col-span-2">
                        <label htmlFor="message" className="block text-sm font-semibold text-brand-text mb-1.5">Messaggio *</label>
                        <textarea
                            id="message" name="message" required minLength={20} rows={4} value={formData.message} onChange={handleChange}
                            className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-slate-900 placeholder:text-slate-400 caret-slate-900 resize-none"
                            placeholder="Descrivi brevemente la tua necessità..."
                        />
                    </div>
                </div>
            </div>

            {/* Honeypot field (hidden) */}
            <input type="text" name="honeypot" value={formData.honeypot} onChange={handleChange} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

            <div className="mt-8 pt-8 border-t border-zinc-100/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <label className="flex items-start gap-3 cursor-pointer group max-w-sm">
                    <div className="relative flex items-center justify-center shrink-0 mt-0.5">
                        <input
                            type="checkbox" name="privacyAccepted" required checked={formData.privacyAccepted} onChange={handleChange}
                            className="peer appearance-none w-5 h-5 border-2 border-zinc-300 rounded focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary checked:bg-secondary checked:border-secondary transition-colors"
                        />
                        <CheckCircle2 className="absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" />
                    </div>
                    <span className="text-[13px] text-zinc-500 leading-relaxed group-hover:text-zinc-700 transition-colors">
                        Ho letto e accetto il trattamento dei dati personali secondo la <Link href="/privacy-policy" className="text-primary font-semibold hover:underline">Privacy Policy</Link> *
                    </span>
                </label>

                <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-secondary/30 disabled:opacity-70 disabled:pointer-events-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary"
                    style={{ background: "linear-gradient(135deg, #014375, #1E99EE)" }}
                >
                    {status === "loading" ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Invio…
                        </>
                    ) : (
                        "Invia richiesta"
                    )}
                </button>
            </div>

            {status === "error" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 p-4 bg-red-50 text-red-600 rounded-xl flex items-start gap-3 border border-red-100">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <p className="text-sm font-medium">{errorMessage}</p>
                </motion.div>
            )}
        </form>
    )
}
