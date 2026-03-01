import { SERVICES } from "@/data/services"
import { ServiceCard } from "@/components/ui/ServiceCard"
import { ContactForm } from "@/components/forms/ContactForm"
import type { Metadata } from "next"

export const metadata: Metadata = {
    title: "I Nostri Servizi | Prime Multiservice",
    description: "Energia, telefonia, consulenza legale, CAF, mutui, noleggio, assistenza domiciliare, networking e supporto PC. Un unico partner per ogni esigenza.",
}

export default function ServiziPage() {
    return (
        <main className="flex flex-col min-h-screen">

            {/* Hero */}
            <section
                className="relative pt-36 pb-20 overflow-hidden"
                style={{ background: "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(30, 153, 238, 0.10) 0%, transparent 70%), #F0F4F8" }}
            >
                {/* Decorative soft blobs */}
                <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />
                <div className="absolute left-0 bottom-0 w-[300px] h-[300px] rounded-full bg-primary/4 blur-[80px] pointer-events-none" />

                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-secondary text-xs font-semibold mb-6 shadow-sm border border-secondary/20 uppercase tracking-widest">
                            Prime Multiservice
                        </span>

                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#0B1220] mb-5 leading-tight">
                            I nostri servizi
                        </h1>

                        <p className="text-zinc-500 text-lg leading-relaxed max-w-xl">
                            Un unico partner per gestire energia, telefonia, consulenza, mobilità e supporto — per privati e aziende, su tutto il territorio.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-16 md:py-24 bg-white flex-1">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {SERVICES.map((service, i) => (
                            <ServiceCard
                                key={service.slug}
                                slug={service.slug}
                                title={service.title}
                                shortDesc={service.shortDesc}
                                index={i}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Form Section */}
            <section className="py-16 md:py-24 bg-zinc-50 border-t border-zinc-100">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-brand-text mb-4">Hai già un’idea? Scrivici</h2>
                        <p className="text-zinc-500 text-lg">Il nostro team è a disposizione per analizzare la tua richiesta senza impegno.</p>
                    </div>
                    <div className="max-w-4xl mx-auto">
                        <ContactForm />
                    </div>
                </div>
            </section>

        </main>
    )
}
