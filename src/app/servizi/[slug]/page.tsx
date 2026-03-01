import { notFound } from "next/navigation"
import Link from "next/link"
import { SERVICES, getServiceBySlug } from "@/data/services"
import { FaqAccordion } from "@/components/ui/FaqAccordion"
import { ContactForm } from "@/components/forms/ContactForm"
import { CheckCircle2, ArrowLeft, ChevronRight } from "lucide-react"
import type { Metadata } from "next"
import { ServicePageClient } from "./ServicePageClient"

export function generateStaticParams() {
    return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>
}): Promise<Metadata> {
    const { slug } = await params
    const service = getServiceBySlug(slug)
    if (!service) return {}
    return {
        title: `${service.title} | Prime Multiservice`,
        description: service.shortDesc,
        openGraph: {
            title: `${service.title} | Prime Multiservice`,
            description: service.shortDesc,
        },
    }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const service = getServiceBySlug(slug)
    if (!service) notFound()

    const Icon = service.icon

    return (
        <main className="flex flex-col min-h-screen">

            {/* Hero */}
            <section
                className="relative pt-36 pb-20 overflow-hidden"
                style={{ background: "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(30, 153, 238, 0.10) 0%, transparent 70%), #F0F4F8" }}
            >
                <div className="container mx-auto px-4 md:px-6">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-1.5 text-xs text-zinc-400 mb-8" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-[var(--color-primary-hover)] transition-colors">Home</Link>
                        <ChevronRight className="w-3 h-3" />
                        <Link href="/servizi" className="hover:text-[var(--color-primary-hover)] transition-colors">Servizi</Link>
                        <ChevronRight className="w-3 h-3" />
                        <span className="text-zinc-600 font-medium">{service.title}</span>
                    </nav>

                    <ServicePageClient
                        slug={service.slug}
                        title={service.title}
                        subtitle={service.subtitle}
                        longDesc={service.longDesc}
                    />
                </div>
            </section>

            {/* Cosa offriamo */}
            <section className="py-16 md:py-24 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {service.bullets.map((bullet, i) => (
                            <li
                                key={i}
                                className="flex items-start gap-3 p-4 rounded-xl bg-brand-bg border border-zinc-100"
                            >
                                <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                                <span className="text-zinc-700 text-sm leading-relaxed">{bullet}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Per chi è */}
            <section className="py-16 md:py-24 bg-zinc-50 border-y border-zinc-100">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-brand-text mb-10 tracking-tight text-center">
                        Per chi è pensato
                    </h2>
                    <div className={`grid gap-8 ${service.forWho?.privati && service.forWho?.aziende ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 max-w-3xl mx-auto"}`}>
                        {service.forWho?.privati && (
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 relative overflow-hidden group hover:shadow-md transition-shadow">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
                                <h3 className="text-xl font-bold text-brand-text mb-4 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">👤</span>
                                    Per i Privati
                                </h3>
                                <p className="text-zinc-500 leading-relaxed text-sm">
                                    {service.forWho.privati}
                                </p>
                            </div>
                        )}
                        {service.forWho?.aziende && (
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 relative overflow-hidden group hover:shadow-md transition-shadow">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
                                <h3 className="text-xl font-bold text-brand-text mb-4 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">🏢</span>
                                    Per le Aziende
                                </h3>
                                <p className="text-zinc-500 leading-relaxed text-sm">
                                    {service.forWho.aziende}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Come funziona */}
            <section className="py-16 md:py-24 bg-brand-bg">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-brand-text mb-12 tracking-tight">
                        Come funziona
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                        <div className="hidden md:block absolute top-8 left-[calc(16.67%+1.5rem)] right-[calc(16.67%+1.5rem)] h-px bg-zinc-200" />
                        {service.steps.map((step, i) => (
                            <div key={i} className="relative flex flex-col items-center text-center">
                                <div
                                    className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-extrabold mb-5 shadow-md relative z-10"
                                    style={{ background: "linear-gradient(135deg, #014375, #1E99EE)", color: "#fff" }}
                                >
                                    {String(i + 1).padStart(2, "0")}
                                </div>
                                <h3 className="font-bold text-brand-text mb-2">{step.title}</h3>
                                <p className="text-zinc-500 text-sm leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-16 md:py-24 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-brand-text mb-10 tracking-tight">
                        Domande frequenti
                    </h2>
                    <FaqAccordion faqs={service.faq} />
                </div>
            </section>

            {/* Form Section */}
            <section className="py-16 md:py-24 bg-zinc-50 border-t border-zinc-100" id="contact-form">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <h2 className="text-2xl md:text-3xl font-extrabold text-brand-text mb-4 tracking-tight">Richiedi informazioni per questo servizio</h2>
                        <p className="text-zinc-500 text-lg">Compila il modulo per ricevere assistenza o un preventivo personalizzato, senza impegno.</p>
                    </div>
                    <div className="max-w-4xl mx-auto">
                        <ContactForm source={`Service:${service.slug}`} />
                    </div>
                </div>
            </section>

            {/* CTA Band */}
            <section className="py-20 bg-[#0B1220] text-white">
                <div className="container mx-auto px-4 md:px-6 text-center max-w-2xl">
                    <div
                        className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                        style={{ background: "linear-gradient(135deg, #014375, #1E99EE)" }}
                    >
                        <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h2 className="text-3xl font-extrabold mb-4">{service.ctaTitle}</h2>
                    <p className="text-zinc-400 mb-8 leading-relaxed max-w-lg mx-auto">
                        {service.ctaSubtitle || "Il nostro team è pronto ad ascoltarti. La prima consulenza è gratuita e senza impegno."}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href={`/contatti?service=${service.slug}`}
                            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-secondary/20"
                            style={{ background: "linear-gradient(135deg, #014375, #1E99EE)", color: "#fff" }}
                        >
                            {service.ctaText}
                        </Link>
                        <Link
                            href="/servizi"
                            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm border border-white/20 text-white hover:bg-white/10 transition-all duration-300"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Vedi tutti i servizi
                        </Link>
                    </div>
                </div>
            </section>

            {/* Altri servizi */}
            <section className="py-16 bg-white border-t border-zinc-100">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-4xl mx-auto">
                        <h3 className="text-xl font-bold text-brand-text mb-8">
                            Esplora altri servizi
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {SERVICES.filter(s => s.slug !== service.slug).slice(0, 3).map((other) => {
                                const OtherIcon = other.icon
                                return (
                                    <Link
                                        key={other.slug}
                                        href={`/servizi/${other.slug}`}
                                        className="flex items-center gap-4 p-4 rounded-xl border border-zinc-100 hover:border-secondary/30 hover:shadow-md transition-all group"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-brand-bg flex items-center justify-center text-primary group-hover:bg-[var(--color-secondary-hover)]/10 group-hover:text-[var(--color-secondary-hover)] transition-colors">
                                            <OtherIcon className="w-5 h-5" />
                                        </div>
                                        <span className="font-semibold text-sm text-brand-text group-hover:text-[var(--color-secondary-hover)] transition-colors line-clamp-2">
                                            {other.title}
                                        </span>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </section>

        </main>
    )
}
