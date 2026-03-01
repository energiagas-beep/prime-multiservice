import type { Metadata } from "next"

export const metadata: Metadata = {
    title: "Termini e Condizioni | Prime Multiservice",
    description: "Termini e condizioni d'uso del sito web di Prime Multiservice.",
}

export default function TerminiCondizioni() {
    return (
        <main className="flex flex-col min-h-screen bg-brand-bg">
            <section className="pt-36 pb-20">
                <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                    <div className="mb-10">
                        <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-white text-secondary text-xs font-bold shadow-sm border border-secondary/20 uppercase tracking-widest mb-6">
                            Note Legali
                        </span>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#0B1220] mb-4">Termini e Condizioni</h1>
                        <p className="text-zinc-500 text-sm">Ultimo aggiornamento: febbraio 2025</p>
                    </div>

                    <div className="space-y-8 text-zinc-700 leading-relaxed">

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">1. Scopo del sito</h2>
                            <p>Il sito web di <strong>Prime Multiservice</strong> ha scopo esclusivamente <strong>informativo</strong>. Consente agli utenti di conoscere i servizi offerti e di inviare richieste di contatto o preventivo tramite appositi moduli. Non è previsto alcun acquisto online, né l&apos;effettuazione di pagamenti tramite il sito.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">2. Modalità di contatto</h2>
                            <p>Gli utenti possono contattare Prime Multiservice attraverso:</p>
                            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                                <li>I moduli di contatto presenti nelle pagine del sito</li>
                                <li>L&apos;indirizzo email: <a href="mailto:info@primemultiservice.it" className="text-secondary hover:underline">info@primemultiservice.it</a></li>
                                <li>Il numero telefonico: <a href="tel:0362287365" className="text-secondary hover:underline">0362 287365</a></li>
                                <li>I recapiti fisici indicati nella pagina Contatti</li>
                            </ul>
                            <p className="mt-3">L&apos;invio di una richiesta tramite il sito non costituisce accettazione di alcuna offerta commerciale né perfezionamento di un contratto.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">3. Limitazione di responsabilità</h2>
                            <p>Le informazioni presenti sul sito sono fornite a titolo <strong>puramente indicativo</strong> e possono essere soggette a variazioni senza preavviso. Prime Multiservice non garantisce:</p>
                            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                                <li>La completezza o l&apos;accuratezza assoluta delle informazioni pubblicate</li>
                                <li>La continua disponibilità del sito o dei servizi descritti</li>
                                <li>Che i contenuti siano vincolanti ai fini contrattuali</li>
                            </ul>
                            <p className="mt-3">Prime Multiservice non è responsabile per danni diretti o indiretti derivanti dall&apos;utilizzo del sito o dall&apos;affidamento sui contenuti in esso presenti.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">4. Proprietà intellettuale</h2>
                            <p>Tutti i contenuti del sito — inclusi testi, immagini, loghi, grafiche e codice — sono di proprietà di Prime Multiservice o dei rispettivi titolari e sono protetti dalla normativa sul diritto d&apos;autore. È vietata la riproduzione, distribuzione o modifica senza esplicita autorizzazione scritta.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">5. Legge applicabile e foro competente</h2>
                            <p>I presenti Termini e Condizioni sono regolati dalla <strong>legge italiana</strong>. Per qualsiasi controversia relativa all&apos;uso del sito o ai servizi offerti, salvo diversa normativa applicabile, il foro competente è quello di <strong>Monza</strong>.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">6. Modifiche</h2>
                            <p>Prime Multiservice si riserva il diritto di aggiornare i presenti Termini in qualsiasi momento. Le modifiche entrano in vigore dalla data di pubblicazione sul sito. Ti invitiamo a consultare periodicamente questa pagina.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">7. Contatti</h2>
                            <p>Per qualsiasi informazione: <a href="mailto:info@primemultiservice.it" className="text-secondary hover:underline">info@primemultiservice.it</a></p>
                        </section>

                    </div>
                </div>
            </section>
        </main>
    )
}
