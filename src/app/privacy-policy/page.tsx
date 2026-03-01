import type { Metadata } from "next"

export const metadata: Metadata = {
    title: "Privacy Policy | Prime Multiservice",
    description: "Informativa sul trattamento dei dati personali ai sensi del GDPR (Reg. UE 2016/679) – Prime Multiservice.",
}

export default function PrivacyPolicy() {
    return (
        <main className="flex flex-col min-h-screen bg-brand-bg">
            <section className="pt-36 pb-20">
                <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                    <div className="mb-10">
                        <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-white text-secondary text-xs font-bold shadow-sm border border-secondary/20 uppercase tracking-widest mb-6">
                            Note Legali
                        </span>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#0B1220] mb-4">Privacy Policy</h1>
                        <p className="text-zinc-500 text-sm">Ultimo aggiornamento: febbraio 2025</p>
                    </div>

                    <div className="prose prose-zinc max-w-none space-y-8 text-zinc-700 leading-relaxed">

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">1. Titolare del trattamento</h2>
                            <p>Il titolare del trattamento dei dati personali è:</p>
                            <div className="bg-white border border-zinc-100 rounded-xl p-5 mt-3 text-sm space-y-1">
                                <p><strong>Ragione sociale:</strong> Prime Multiservice s.r.l.s</p>
                                <p><strong>Sede legale:</strong> Via Giuseppe Garibaldi 30, Nova Milanese 20834</p>
                                <p><strong>Telefono:</strong> 0362 287365</p>
                                <p><strong>Email:</strong> info@primemultiservice.it</p>
                                <p><strong>P.IVA:</strong> 14552310964</p>
                                <p><strong>PEC:</strong> prime.multiservice@pec.it</p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">2. Dati raccolti</h2>
                            <p>Raccogliamo esclusivamente i dati che l&apos;utente inserisce volontariamente nei moduli di contatto presenti sul sito. Non raccogliamo dati di navigazione, non utilizziamo sistemi di profilazione né vendiamo informazioni a terzi.</p>
                            <p className="mt-3"><strong>Modulo Privati:</strong></p>
                            <ul className="list-disc pl-5 mt-1 space-y-1 text-sm">
                                <li>Nome e Cognome</li>
                                <li>Codice Fiscale</li>
                                <li>Numero di telefono</li>
                                <li>Indirizzo email</li>
                                <li>Messaggio libero</li>
                                <li>Consenso al trattamento dei dati</li>
                            </ul>
                            <p className="mt-3"><strong>Modulo Aziende:</strong></p>
                            <ul className="list-disc pl-5 mt-1 space-y-1 text-sm">
                                <li>Ragione sociale</li>
                                <li>Partita IVA</li>
                                <li>Sede legale</li>
                                <li>Numero di telefono</li>
                                <li>Indirizzo email</li>
                                <li>Messaggio libero</li>
                                <li>Consenso al trattamento dei dati</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">3. Finalità del trattamento</h2>
                            <ul className="list-disc pl-5 space-y-1 text-sm">
                                <li>Rispondere alle richieste di informazioni o preventivo inviate tramite il form di contatto</li>
                                <li>Ricontattare l&apos;utente per completare la gestione della richiesta</li>
                                <li>Fornire assistenza post-contatto relativa ai servizi richiesti</li>
                                <li>Adempiere a obblighi di legge ove applicabili</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">4. Base giuridica</h2>
                            <p>Il trattamento dei dati si basa su:</p>
                            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                                <li><strong>Esecuzione di misure precontrattuali</strong> su richiesta dell&apos;interessato (art. 6, par. 1, lett. b) GDPR) – per rispondere alle richieste di contatto</li>
                                <li><strong>Consenso dell&apos;interessato</strong> (art. 6, par. 1, lett. a) GDPR) – dove espressamente richiesto dal form</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">5. Conservazione dei dati</h2>
                            <p>I dati vengono conservati per il tempo strettamente necessario a evadere la richiesta e, in ogni caso, per un periodo non superiore a <strong>24 mesi</strong> dall&apos;ultimo contatto, salvo obblighi di legge che impongano periodi diversi.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">6. Destinatari</h2>
                            <p>I dati possono essere accessibili a:</p>
                            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                                <li>Personale interno incaricato del trattamento</li>
                                <li>Fornitori tecnici (hosting, servizi email) che trattano i dati per conto del titolare, nella sola misura necessaria all&apos;erogazione del servizio</li>
                            </ul>
                            <p className="mt-2">I dati non vengono ceduti, venduti o comunicati a terzi per finalità commerciali o di profilazione.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">7. Sicurezza</h2>
                            <p>Adottiamo misure tecniche e organizzative adeguate a proteggere i dati da accessi non autorizzati, perdita o distruzione. L&apos;accesso ai dati è limitato al personale autorizzato.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">8. Minori</h2>
                            <p>Il sito e i relativi servizi non sono destinati a minori di 18 anni. Non raccogliamo consapevolmente dati personali di minori.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">9. Diritti dell&apos;interessato</h2>
                            <p>In qualsiasi momento hai il diritto di:</p>
                            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                                <li><strong>Accesso:</strong> ottenere conferma del trattamento e copia dei tuoi dati</li>
                                <li><strong>Rettifica:</strong> correggere dati inesatti o incompleti</li>
                                <li><strong>Cancellazione:</strong> richiedere la cancellazione dei tuoi dati (&quot;diritto all&apos;oblio&quot;)</li>
                                <li><strong>Limitazione:</strong> limitare il trattamento in determinati casi</li>
                                <li><strong>Opposizione:</strong> opporti al trattamento per motivi legittimi</li>
                                <li><strong>Portabilità:</strong> ricevere i tuoi dati in formato strutturato</li>
                                <li><strong>Reclamo:</strong> presentare reclamo al Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">www.garanteprivacy.it</a>)</li>
                            </ul>
                            <p className="mt-3">Per esercitare i tuoi diritti, scrivi a: <a href="mailto:info@primemultiservice.it" className="text-secondary hover:underline">info@primemultiservice.it</a></p>
                        </section>

                    </div>
                </div>
            </section>
        </main>
    )
}
