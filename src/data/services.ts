import { Zap, Smartphone, Scale, FileText, Network, Car, Heart, Landmark, MonitorSmartphone, LucideIcon } from "lucide-react"

export interface ServiceFaq {
    question: string
    answer: string
}

export interface ServiceForWho {
    privati?: string
    aziende?: string
}

export interface Service {
    slug: string
    title: string
    shortDesc: string
    longDesc: string
    icon: LucideIcon
    bullets: string[]
    steps: { title: string; desc: string }[]
    forWho: ServiceForWho
    faq: ServiceFaq[]
    ctaTitle: string
    ctaSubtitle?: string
    ctaText: string
    subtitle?: string
}

export const SERVICES: Service[] = [
    {
        slug: "energia-gas",
        title: "Energia e Gas",
        subtitle: "Energia e Gas per privati e aziende",
        shortDesc: "Risparmia sui costi energetici con un’analisi chiara e una proposta su misura.",
        longDesc: "Gestiamo la fornitura di energia elettrica e gas naturale con tariffe competitive e contratti chiari, senza costi nascosti. Ti affianchiamo nella comparazione delle offerte, nel cambio operatore, nella gestione del contratto e nel supporto post-contratto mediante un referente commerciale fisico dedicato.",
        icon: Zap,
        bullets: [
            "Analisi bolletta e consumi (costi fissi/variabili)",
            "Confronto offerte e consulenza trasparente",
            "Supporto per attivazioni, volture e subentri",
            "Ottimizzazione per famiglie, PMI e attività",
            "Assistenza post-attivazione"
        ],
        steps: [
            { title: "Invio dati", desc: "Ci invii una bolletta o i dati (anche foto)." },
            { title: "Proposta", desc: "Valutiamo opzioni e ti proponiamo la migliore." },
            { title: "Attivazione", desc: "Gestiamo pratica e attivazione + supporto." }
        ],
        forWho: {
            privati: "Riduciamo le spese di casa selezionando le tariffe più limpide e sicure, gestendo per te tutta la noiosa burocrazia e la comparazione.",
            aziende: "Ottimizziamo i costi operativi della tua impresa elaborando strategie di risparmio energetico e supportando PMI o grandi strutture."
        },
        faq: [
            { question: "Quanto tempo serve per attivare?", answer: "L’attivazione del servizio avviene generalmente entro 5 giorni lavorativi dalla conferma della richiesta, senza interruzioni della fornitura." },
            { question: "Quanto tempo serve per cambiare operatore?", answer: "Il cambio operatore viene completato normalmente entro un massimo di 30 giorni, senza alcuna sospensione del servizio. Gestiamo noi tutte le pratiche burocratiche." },
            { question: "Serve cambiare contatore?", answer: "No, il contatore rimane lo stesso. Si tratta solo di un passaggio amministrativo e commerciale." },
            { question: "Posso fare voltura/subentro con voi?", answer: "Assolutamente sì. Gestiamo per te le pratiche di voltura e subentro in pochi giorni." },
        ],
        ctaTitle: "Vuoi tagliare i costi della bolletta?",
        ctaText: "Richiedi analisi bolletta"
    },
    {
        slug: "telefonia",
        title: "Telefonia Fissa e Mobile",
        subtitle: "Per privati e aziende",
        shortDesc: "Fibra e mobile affidabili, piani chiari e assistenza nella portabilità.",
        longDesc: "Offriamo soluzioni di telefonia fissa, mobile e fibra ottica per privati e imprese. Collaboriamo con i principali operatori per garantirti la migliore copertura e le tariffe più competitive.",
        icon: Smartphone,
        bullets: [
            "Offerte fibra/FTTC/FTTH (dove disponibile)",
            "Piani mobile per privati e business",
            "Portabilità numero e migrazione linea",
            "Configurazione base e supporto tecnico",
            "Consulenza su costi e copertura",
            "Attivazione eSIM"
        ],
        steps: [
            { title: "Verifica", desc: "Capire esigenze + verifica copertura." },
            { title: "Piano migliore", desc: "Proposta piano migliore." },
            { title: "Attivazione", desc: "Attivazione/portabilità e assistenza." }
        ],
        forWho: {
            privati: "Connessioni stabili per streaming e smart working a casa, oltre a piani mobile trasparenti senza costi nascosti.",
            aziende: "Reti ultraveloci per l'ufficio, gestione centralizzata delle SIM dei dipendenti e supporto tecnico proprietario rapido."
        },
        faq: [
            { question: "Posso mantenere il mio numero attuale?", answer: "Sì, la portabilità del numero è sempre garantita per legge, senza costi astronomici." },
            { question: "Come verifico la copertura in Fibra?", answer: "Ce ne occupiamo noi gratuitamente, indicandoti qual è la tecnologia reale al tuo indirizzo (FTTH, FTTC o FWA)." },
            { question: "Che succede in caso di disservizio?", answer: "Ti offriamo supporto diretto, facendo da tramite con l'operatore per velocizzare le risoluzioni." }
        ],
        ctaTitle: "La connessione giusta per le tue esigenze",
        ctaSubtitle: "Analizziamo copertura, costi e soluzioni disponibili per offrirti la proposta più adatta, senza vincoli nascosti.",
        ctaText: "Verifica la tua copertura"
    },
    {
        slug: "consulenza-legale",
        title: "Consulenza Legale",
        subtitle: "Competenza al tuo fianco",
        shortDesc: "Supporto legale pratico e chiaro per contratti, controversie e tutela dei tuoi interessi.",
        longDesc: "Offriamo un primo inquadramento della situazione per valutare la natura della richiesta e verificare l’eventuale necessità di un approfondimento con il professionista competente.",
        icon: Scale,
        bullets: [
            "Consulenza contrattuale e pareri",
            "Assistenza per controversie e contestazioni",
            "Lettere, diffide e comunicazioni formali",
            "Supporto documentale e strategia",
            "Affiancamento per privati e imprese"
        ],
        steps: [
            { title: "Raccolta documenti", desc: "Raccolta documenti e contesto." },
            { title: "Analisi", desc: "Analisi e proposta soluzione." },
            { title: "Azione", desc: "Azione e supporto fino alla chiusura." }
        ],
        forWho: {
            privati: "Tutela dei diritti civili, supporto in questioni condominiali, familiari e redazione di lettere formali per far valere i propri diritti.",
            aziende: "Revisione contratti commerciali, compliance, recupero crediti stragiudiziale e prevenzione dei contenziosi lavorativi."
        },
        faq: [
            { question: "La prima consulenza ha un costo?", answer: "Prima consulenza: screening gratuito." },
            { question: "Operate a livello nazionale?", answer: "Sì, per casi trattabili stragiudizialmente o documentali operiamo in tutta Italia attraverso il nostro network." },
            { question: "Oltre alle diffide, andate in causa?", answer: "La nostra missione è risolvere i contrasti in fase stragiudiziale, ma qualora servisse, abbiamo partner per l'iter giudiziale." }
        ],
        ctaTitle: "Hai bisogno di assistenza legale?",
        ctaText: "Prenota una consulenza"
    },
    {
        slug: "caf",
        title: "Centro Dati Contabili – Associato CAF",
        subtitle: "Servizi fiscali certificati",
        shortDesc: "Pratiche fiscali e CAF gestite con precisione, tempi chiari e assistenza completa.",
        longDesc: "Un centro contabile al tuo fianco per lo svolgimento in modo rapido e professionale delle tue esigenze contabili e amministrative.",
        icon: FileText,
        bullets: [
            "730 e dichiarazioni",
            "ISEE e aggiornamenti nucleo",
            "Bonus e pratiche collegate (se applicabili)",
            "Assistenza documenti e invio pratiche",
            "Supporto patronato (se previsto)"
        ],
        steps: [
            { title: "Contatto", desc: "Prenotazione/contatto." },
            { title: "Raccolta", desc: "Raccolta documenti." },
            { title: "Consegna", desc: "Pratica completata + consegna ricevute." }
        ],
        forWho: {
            privati: "Ci assicuriamo che tu ottenga tutti i bonus o le agevolazioni che ti spettano per legge, eliminando lo stress del Fisco."
        },
        faq: [
            { question: "Posso inviarvi i documenti a distanza?", answer: "Certamente, puoi utilizzare la nostra piattaforma sicura o contattarci via mail." },
            { question: "Il calcolo ISEE si fa subito?", answer: "Elaboriamo e inviamo i dati in DSU, mediamente l'attestazione ufficiale arriva in 3-5 giorni lavorativi." },
            { question: "Quali sono i costi delle pratiche?", answer: "Molte prestazioni collegate al Patronato sono gratuite o coperte dallo Stato. Per i servizi CAF applichiamo tariffe trasparenti prima di iniziare." }
        ],
        ctaTitle: "Scadenze in vista? Zero stress.",
        ctaText: "Prenota un appuntamento CAF"
    },
    {
        slug: "business-networking",
        title: "Business Networking",
        subtitle: "Connessioni B2B che danno valore",
        shortDesc: "Connessioni B2B mirate per creare opportunità concrete e partnership di valore.",
        longDesc: "Facilitiamo la creazione di relazioni commerciali. Attraverso introduzioni mirate e la nostra rete qualificata, ti aiutiamo ad espanderti.",
        icon: Network,
        bullets: [
            "Analisi azienda e obiettivi commerciali",
            "Matching con partner compatibili",
            "Introduzioni e gestione follow-up",
            "Supporto alla presentazione (pitch)",
            "Networking continuativo"
        ],
        steps: [
            { title: "Analisi", desc: "Profilo e obiettivo." },
            { title: "Matching", desc: "Matching e shortlist." },
            { title: "Connessione", desc: "Introduzioni + follow-up." }
        ],
        forWho: {
            aziende: "Ideale per CEO e direttori commerciali che vogliono accorciare il ciclo di vendita conoscendo direttamente i referenti primari di altre aziende."
        },
        faq: [
            { question: "A chi si rivolge questa rete?", answer: "Imprenditori, dirigenti e professionisti con partita iva disposti a costruire sinergie e valore condiviso." },
            { question: "Si tratta di aperitivi caotici?", answer: "Assolutamente no. Organizziamo introduzioni selettive 1-to-1 o incontri molto focalizzati sugli affari." },
            { question: "È garantito il fatturato?", answer: "Garantiamo opportunità e contatti altamente in target. La chiusura del business dipende poi dal tuo prodotto e strategia." }
        ],
        ctaTitle: "Espandi la tua rete e cresci.",
        ctaText: "Scopri le opportunità"
    },
    {
        slug: "noleggio-lungo-termine",
        title: "Noleggio Lungo Termine per Aziende",
        subtitle: "Autovetture e veicoli commerciali",
        shortDesc: "Veicoli e flotte con canone chiaro, gestione semplice e consulenza dedicata.",
        longDesc: "Guida un’auto nuova con un canone mensile fisso. Assicurazione, manutenzione e assistenza sempre incluse. Massima libertà di scelta tra i migliori brand.",
        icon: Car,
        bullets: [
            "Preventivi multi-brand e soluzioni flotta",
            "Canone con servizi inclusi",
            "Gestione pratiche e tempi consegna",
            "Supporto cambio/upgrade veicolo",
            "Soluzioni per aziende e professionisti"
        ],
        steps: [
            { title: "Brief", desc: "Esigenze/uso/budget." },
            { title: "Soluzioni", desc: "Proposta veicoli e canone." },
            { title: "Contratto", desc: "Contratto e consegna + assistenza post-vendita (referente commerciale per tutto il periodo del noleggio)." }
        ],
        forWho: {
            aziende: "Mobilità garantita senza immobilizzare capitali, vantaggi fiscali chiari, gestione unificata della flotta commerciale e auto sostitutive incluse."
        },
        faq: [
            { question: "È possibile noleggiare senza anticipo?", answer: "Sì, molte delle nostre offerte prevedono formule ad anticipo zero in base all'istruttoria creditizia." },
            { question: "La manutenzione è davvero tutta inclusa?", answer: "Sì, sia l'ordinaria (tagliandi) che la straordinaria (guasti meccanici). L'auto sostitutiva è un'opzione inseribile." },
            { question: "Quali sono i vantaggi per agenti di commercio?", answer: "Importanti deduzioni dal reddito ai fini IRPEF/IRES e detrazione IVA come previste dalla legge di bilancio." }
        ],
        ctaTitle: "Mettiti alla guida senza pensieri",
        ctaText: "Richiedi preventivo auto"
    },
    {
        slug: "assistenza-domiciliare",
        title: "Assistenza Domiciliare alla Persona",
        subtitle: "Selezione qualificata di badanti h24 e personale per servizi socio-sanitari a ore",
        shortDesc: "Assistenza affidabile a domicilio con profili selezionati e supporto organizzativo.",
        longDesc: "Offriamo supporto domiciliare qualificato per assistere i tuoi cari. La nostra rete di operatori è referenziata, esperta e dedita alla cura della persona.",
        icon: Heart,
        bullets: [
            "Assistenza a ore o h24 (se disponibile)",
            "Supporto per anziani, disabili e famiglie",
            "Selezione e abbinamento profilo",
            "Continuità e sostituzioni (garanzia cambi)",
            "Affiancamento nella gestione iniziale",
            "Monitoraggio periodico dell’operatore"
        ],
        steps: [
            { title: "Analisi", desc: "Analisi bisogno." },
            { title: "Selezione", desc: "Selezione profilo." },
            { title: "Avvio", desc: "Avvio assistenza + monitoraggio." }
        ],
        forWho: {
            privati: "Garantisce serenitą a te e assistenza amorevole ai tuoi cari, direttamente a casa, col supporto amministrativo su permessi o buste paga da parte nostra."
        },
        faq: [
            { question: "Posso chiedere assistenza solo di notte?", answer: "Sì, il servizio è completamente modulabile. Lavoriamo anche nelle fasce orarie serali/notturne e nei fine settimana." },
            { question: "Gli operatori sono referenziati?", answer: "Controlliamo ogni singola referenza passata e le fedine penali. La fiducia e l'empatia sono il nostro principio." },
            { question: "Cosa succede in caso di malattia dell'operatore?", answer: "Provvediamo noi a inviare un operatore sostitutivo per evitare che la persona assistita resti sola." }
        ],
        ctaTitle: "Allevia il peso, affidati a noi.",
        ctaText: "Richiedi un supporto domiciliare"
    },
    {
        slug: "prestiti-mutui",
        title: "Prestiti e Mutui",
        subtitle: "Soluzioni finanziarie su misura",
        shortDesc: "Soluzioni finanziarie su misura con valutazione chiara e supporto nella pratica.",
        longDesc: "Con un mercato del credito incerto e mutevole, il nostro compito è guidarti attraverso il labirinto delle condizioni bancarie fino al traguardo.",
        icon: Landmark,
        bullets: [
            "Analisi fattibilità e rata sostenibile",
            "Confronto soluzioni disponibili",
            "Supporto documentale",
            "Accompagnamento fino all’esito",
            "Soluzioni per esigenze personali e business"
        ],
        steps: [
            { title: "Fattibilità", desc: "Raccolta esigenze e dati." },
            { title: "Proposta", desc: "Proposta opzioni." },
            { title: "Valutazione", desc: "Analisi dei requisiti e verifica della soluzione più sostenibile." },
            { title: "Erogazione", desc: "Pratica e finalizzazione." }
        ],
        forWho: {
            privati: "Per acquistare la prima casa o finanziare progetti importanti ottenendo il tasso minimo senza la frustrazione di impazzire tra 10 filiali bancarie.",
            aziende: "Per accedere ai migliori canali di liquidità, finanziando l’espansione del core business con prodotti d’impresa corretti e iter semplificati."
        },
        faq: [
            { question: "Con quali banche collaborate?", answer: "Monitoriamo l’intero sistema bancario, ma veicoliamo il tuo credito sulle specifiche realtà istituzionali o finanziarie a Noi convenzionate in base all’esigenza." },
            { question: "Ti hanno rifiutato il finanziamento e non sai il perché?", answer: "Contattaci! Possiamo risolvere il tuo problema." },
            { question: "Trattate anche le surroghe o rifinanziamenti?", answer: "Assolutamente sì. Trasferiamo il debito dove i tassi di interesse scendono in modo considerevole." }
        ],
        ctaTitle: "Realizza il tuo progetto in sicurezza.",
        ctaText: "Ottieni studio di fattibilità"
    },
    {
        slug: "assistenza-pc-notebook",
        title: "Assistenza PC e Notebook",
        subtitle: "Supporto tecnico, manutenzione e riparazione",
        shortDesc: "Supporto tecnico rapido per riparazioni, ottimizzazione e problemi software/hardware.",
        longDesc: "Tecnici qualificati ti aiuteranno a resuscitare i dispositivi o risolvere noiosi problemi che rallentano la tua produttività, in tempi certì.",
        icon: MonitorSmartphone,
        bullets: [
            "Diagnosi e risoluzione problemi",
            "Pulizia/ottimizzazione prestazioni",
            "Rimozione malware e configurazioni",
            "Upgrade (SSD/RAM) se richiesto",
            "Assistenza anche da remoto (se possibile)"
        ],
        steps: [
            { title: "Descrizione", desc: "Descrizione problema / contatto." },
            { title: "Diagnosi rapida", desc: "Diagnosi e preventivo." },
            { title: "Riconsegna", desc: "Intervento e riconsegna." }
        ],
        forWho: {
            privati: "Se il PC è troppo lento o sospetti di avere virus, interveniamo garantendo la sicurezza informatica dei tuoi dati, le foto, o lo studio dei figli.",
            aziende: "Gestiamo imprevisti urgenti (schermi neri e macchine bloccate) sulle postazioni dei dipendenti mitigando le disconnessioni operative aziendali."
        },
        faq: [
            { question: "Riuscite a salvare i dati in un PC non accendibile?", answer: "Sì. Procediamo regolarmente con l'estrazione fisica sicura degli hard-disk e facciamo migrazione dati su dischi esterni sani." },
            { question: "Intervenite in tele-assistenza (da remoto)?", answer: "Laddove il problema sia solamente 'di programma' operiamo spessissimo da remoto accelerando decisamente la risoluzione." },
            { question: "Mi conviene farlo sistemare o lo ricompro?", answer: "Una consulenza etica te la diamo sempre prima. Sovente con soli 80/100 euro per il cambio verso SSD, ottieni una macchina tre volte più capace e fresca di una economica da 300 euro acquistata nuova in logica Discount." }
        ],
        ctaTitle: "Problemi col Computer?",
        ctaText: "Chiama l'assistenza tecnica"
    }
]

export function getServiceBySlug(slug: string): Service | undefined {
    return SERVICES.find((s) => s.slug === slug)
}
