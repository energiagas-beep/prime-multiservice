import type { Metadata } from "next"
import { ManageCookiesButton } from "@/components/cookie/ManageCookiesButton"

export const metadata: Metadata = {
    title: "Cookie Policy | Prime Multiservice",
    description: "Informativa sull'uso dei cookie e delle tecnologie di tracciamento – Prime Multiservice.",
}

export default function CookiePolicy() {
    return (
        <main className="flex flex-col min-h-screen bg-brand-bg">
            <section className="pt-36 pb-20">
                <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                    <div className="mb-10">
                        <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-white text-secondary text-xs font-bold shadow-sm border border-secondary/20 uppercase tracking-widest mb-6">
                            Note Legali
                        </span>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#0B1220] mb-4">Cookie Policy</h1>
                        <p className="text-zinc-500 text-sm">Ultimo aggiornamento: febbraio 2025</p>
                    </div>

                    <div className="space-y-8 text-zinc-700 leading-relaxed">

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">1. Cosa sono i cookie</h2>
                            <p>I cookie sono piccoli file di testo salvati nel browser quando visiti un sito web. Questo sito utilizza anche <strong>localStorage</strong>, un meccanismo di archiviazione locale nel browser, funzionalmente simile ai cookie ma non trasmesso al server ad ogni richiesta. Utilizziamo localStorage per salvare le tue preferenze cookie sul tuo dispositivo.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">2. Tipologie di cookie</h2>
                            <div className="space-y-4">
                                <div className="bg-white border border-zinc-100 rounded-xl p-5">
                                    <p className="font-semibold text-[#0B1220] mb-1">Necessari (tecnici)</p>
                                    <p className="text-sm text-zinc-600">Essenziali per il corretto funzionamento del sito. Non richiedono consenso. Includono la memorizzazione delle tue preferenze sui cookie.</p>
                                </div>
                                <div className="bg-white border border-zinc-100 rounded-xl p-5">
                                    <p className="font-semibold text-[#0B1220] mb-1">Analitici</p>
                                    <p className="text-sm text-zinc-600">Ci aiutano a capire come il sito viene utilizzato (es. Google Analytics). <strong>Attualmente non attivi.</strong> Verranno caricati solo previo tuo consenso esplicito.</p>
                                </div>
                                <div className="bg-white border border-zinc-100 rounded-xl p-5">
                                    <p className="font-semibold text-[#0B1220] mb-1">Marketing</p>
                                    <p className="text-sm text-zinc-600">Utilizzati per mostrare pubblicità personalizzata e misurare l&apos;efficacia delle campagne (es. Meta Pixel). <strong>Attualmente non attivi.</strong> Verranno caricati solo previo tuo consenso esplicito.</p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">3. Cookie e archiviazione locale utilizzati</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm border-collapse">
                                    <thead>
                                        <tr className="bg-zinc-100">
                                            <th className="text-left p-3 font-semibold text-brand-text rounded-tl-lg">Chiave</th>
                                            <th className="text-left p-3 font-semibold text-brand-text">Tipo</th>
                                            <th className="text-left p-3 font-semibold text-brand-text">Scopo</th>
                                            <th className="text-left p-3 font-semibold text-brand-text rounded-tr-lg">Durata</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-100">
                                        <tr className="bg-white">
                                            <td className="p-3 font-mono text-xs text-secondary">pm_cookie_prefs</td>
                                            <td className="p-3 text-zinc-600">localStorage (necessario)</td>
                                            <td className="p-3 text-zinc-600">Memorizza le tue preferenze cookie (analitici, marketing)</td>
                                            <td className="p-3 text-zinc-600">Persistente (cancellabile manualmente)</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <p className="text-sm text-zinc-500 mt-3">Nota: utilizziamo <strong>localStorage</strong> invece dei cookie HTTP tradizionali. I dati rimangono sul tuo dispositivo e non vengono trasmessi al server.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">4. Come gestire le preferenze</h2>
                            <p className="mb-3">Puoi modificare le tue preferenze in qualsiasi momento cliccando il pulsante qui sotto:</p>
                            <ManageCookiesButton />
                            <p className="text-sm text-zinc-500 mt-4">Puoi anche cancellare i dati dall&apos;archiviazione locale del browser tramite le impostazioni del tuo browser (Impostazioni → Privacy → Cancella dati di navigazione).</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">5. Cookie di terze parti futuri</h2>
                            <p>In futuro potremmo attivare strumenti analitici (es. Google Analytics) o di marketing (es. Meta Pixel). Tali strumenti verranno caricati <strong>solo dopo aver ottenuto il tuo consenso esplicito</strong> tramite il banner cookie. La presente policy verrà aggiornata di conseguenza.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-brand-text mb-3">6. Contatti</h2>
                            <p>Per domande sui cookie o sul trattamento dei dati, scrivi a: <a href="mailto:info@primemultiservice.it" className="text-secondary hover:underline">info@primemultiservice.it</a></p>
                        </section>

                    </div>
                </div>
            </section>
        </main>
    )
}
