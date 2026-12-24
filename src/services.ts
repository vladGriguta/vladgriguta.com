// The service pages, in both languages. One entry = one page in English
// (/services/<slug>/) and one in Romanian (/ro/servicii/<slug>/), plus a card on the home page.
// Keep claims here to results that are already described under "Selected work".
export type Lang = 'en' | 'ro';

export interface ServiceCopy {
  slug: string;
  /** Page and search-result title, without the name */
  title: string;
  /** Search-result description */
  description: string;
  h1: string;
  lede: string;
  /** Short text for the home page card */
  card: { tag: string; title: string; text: string };
  signsTitle: string;
  signs: string[];
  getTitle: string;
  get: [string, string][];
  /** How the work goes, step by step. Optional: the section shows only when it is filled in. */
  stepsTitle?: string;
  steps?: string[];
  /** Price, duration and what the client has to do. Optional, like the steps. */
  termsTitle?: string;
  terms?: [string, string][];
  /** An example of the result, linked next to the contact button */
  sample?: { href: string; label: string };
  proofTitle: string;
  proof: [string, string][];
}

export const servicePath = (lang: Lang, slug: string) =>
  lang === 'ro' ? `/ro/servicii/${slug}/` : `/services/${slug}/`;

export const services: Record<Lang, ServiceCopy>[] = [
  {
    en: {
      slug: 'rag-audit',
      title: 'AI agent and assistant testing, Romania and remote',
      description: 'Independent testing of AI agents and assistants on real questions and tasks. You get measured quality, the causes of failures, a ranked list of fixes and checks you can run again.',
      h1: 'I test AI agents and assistants before your customers do, and build the checks that keep them working.',
      lede: 'On a regulatory RAG system, I showed that the vendor\'s metrics were flawed and rebuilt the evaluation on real-world data. The findings changed the client\'s strategy. I do the same for your assistant or agent: I run it on the questions and tasks your users actually bring, because that is where vendor numbers tend to fall apart, and I tell you how often it gets them right and what I would fix first.',
      card: { tag: 'AI agents · Assistants · RAG', title: 'AI agent and assistant testing', text: 'An independent test of your agent, assistant or document search on real questions and tasks, with the causes of failures and what to fix first.' },
      signsTitle: 'When this helps',
      signs: [
        'A vendor reports high accuracy, but your people do not trust the answers.',
        'The demo went well, yet it struggles with the questions and documents your people actually have.',
        'The agent can change something, such as an order or a customer record, and nobody has tested whether it stops when it should.',
        'Every time the model or the prompt changes, you find out from customers what broke.',
        'You are about to sign, extend or launch, and want an independent opinion first.',
      ],
      getTitle: 'What you get',
      get: [
        ['A test set built from real use', 'Questions and tasks from your own users, with the correct results agreed with your experts. It stays with you, so you can run it before every release and every model change without calling me.'],
        ['Each step measured separately', 'A single score does not tell you what to fix. For an assistant over documents I separate finding the right passage from answering correctly based on it, and for an agent I check whether it picked the right tool, used it correctly, and stopped or asked when it should have.'],
        ['Access checked with different users', 'Whether people can get answers from documents or data they are not allowed to see.'],
        ['A ranked list of fixes', 'Each with the failure it addresses, in plain language for management and in enough detail for the engineers.'],
        ['The same test again after the fixes', 'Included once, within 60 days, so you have numbers on whether the fixes worked and not just my word for it.'],
        ['Help with the fixes, if you want it', 'I can implement them with your team, or hand over and leave.'],
      ],
      sample: { href: '/sample-rag-audit/', label: 'See a sample report' },
      stepsTitle: 'How it goes',
      steps: [
        'We start with a 30-minute call in which you show me the assistant and where it fails, and if I think a test would not help, I will tell you.',
        'You send about 100 questions or tasks that people really brought to it, the documents or systems behind them, and access to a test version.',
        'I run all of them, check each result against the source and group the failures by cause, because the cause decides what is worth fixing.',
        'You get the report, and I go through it with your team for an hour.',
        'Once your fixes are in, I run the same test again.',
      ],
      termsTitle: 'Time and price',
      terms: [
        ['Two weeks', 'From the day I have the questions or tasks and access until you hold the report.'],
        ['From €1,900', 'For one assistant or agent in one language, excluding VAT. You know the exact price before we start.'],
        ['About three hours from your expert', 'To confirm the correct results, which is the one part I cannot do from outside.'],
      ],
      proofTitle: 'Where I have done this',
      proof: [
        ['A sample test on public data', '1,190 questions in Romanian, put to a small demonstrator. Right answers rose from 28% to 68% after two changes to the search. The full report is linked at the top of this page.'],
        ['DocChunker, my open-source library', 'I tested how much of a contract survives on its way to an assistant, in five tools including my own, and published the scripts with the results.'],
        ['Regulatory RAG system', "Showed the vendor's metrics were flawed and rebuilt the evaluation on real-world data. The findings changed the client's strategy."],
        ["A bank's internal procedures", 'Built bottom-up hierarchical chunking for long documents. Retrieval recall doubled.'],
        ['Internal knowledge assistant', "RAG over a company's internal documentation, extended with graph-database lookups."],
      ],
    },
    ro: {
      slug: 'audit-rag',
      title: 'Testare de agenți și asistenți AI pentru companii',
      description: 'Testare independentă pentru agenți și asistenți AI, pe întrebări și sarcini reale. Afli cât de des reușesc, de ce greșesc, ce repari întâi și rămâi cu teste de rulat din nou.',
      h1: 'Testez agenții și asistenții AI înaintea clienților tăi și construiesc verificările care îi țin în funcțiune.',
      lede: 'La un sistem RAG de reglementări am arătat că metricile furnizorului erau greșite și am refăcut evaluarea pe date reale. Concluziile au schimbat strategia clientului. Fac același lucru pentru asistentul sau agentul tău: îl rulez pe întrebările și sarcinile cu care chiar vin utilizatorii, pentru că acolo cifrele furnizorilor tind să nu se mai confirme, și îți spun cât de des reușește și ce aș repara întâi.',
      card: { tag: 'Agenți AI · Asistenți · RAG', title: 'Testare de agenți și asistenți AI', text: 'Un test independent al agentului, al asistentului sau al căutării în documente, pe întrebări și sarcini reale, cu motivele pentru care greșește și ce repari întâi.' },
      signsTitle: 'Când te ajută',
      signs: [
        'Furnizorul raportează acuratețe mare, dar oamenii tăi nu au încredere în răspunsuri.',
        'Demo-ul a mers bine, însă asistentul se încurcă la întrebările și documentele pe care le au de fapt oamenii tăi.',
        'Agentul poate schimba ceva, cum ar fi o comandă sau datele unui client, și nimeni n-a testat dacă se oprește atunci când trebuie.',
        'De fiecare dată când se schimbă modelul sau promptul, afli de la clienți ce s-a stricat.',
        'Urmează să semnezi, să prelungești sau să lansezi și vrei întâi o părere independentă.',
      ],
      getTitle: 'Ce primești',
      get: [
        ['Un set de teste din utilizarea reală', 'Întrebări și sarcini de la utilizatorii tăi, cu rezultatele corecte stabilite împreună cu experții tăi. Rămâne la tine, ca să îl poți rula înainte de fiecare versiune și de fiecare schimbare de model fără să mai ai nevoie de mine.'],
        ['Fiecare pas, măsurat separat', 'Un singur scor nu îți spune ce să repari. La un asistent peste documente separ găsirea pasajului potrivit de răspunsul dat pe baza lui, iar la un agent verific dacă a ales tool-ul potrivit, l-a folosit corect și s-a oprit sau a întrebat când era cazul.'],
        ['Accesul, verificat cu utilizatori diferiți', 'Dacă cineva poate obține răspunsuri din documente sau date pe care nu are voie să le vadă.'],
        ['O listă de reparații, în ordinea importanței', 'Fiecare cu problema pe care o rezolvă, pe înțelesul managementului și cu destule detalii pentru ingineri.'],
        ['Același test, repetat după reparații', 'Inclus o dată, în 60 de zile, ca să ai cifre despre cât au ajutat reparațiile, nu doar cuvântul meu.'],
        ['Ajutor la reparații, dacă vrei', 'Le pot implementa împreună cu echipa ta sau predau totul și mă retrag.'],
      ],
      sample: { href: '/ro/exemplu-audit-rag/', label: 'Vezi un raport-exemplu' },
      stepsTitle: 'Cum decurge',
      steps: [
        'Începem cu o discuție de 30 de minute în care îmi arăți asistentul și unde dă greș, iar dacă eu cred că un test nu te-ar ajuta, îți spun.',
        'Îmi trimiți circa 100 de întrebări sau sarcini cu care oamenii chiar au venit, documentele sau sistemele din spate și acces la o versiune de test.',
        'Le rulez pe toate, compar fiecare rezultat cu sursa și grupez greșelile după cauză, pentru că de ea depinde ce merită reparat.',
        'Primești raportul și îl parcurg timp de o oră cu echipa ta.',
        'După ce ați făcut reparațiile, rulez din nou același test.',
      ],
      termsTitle: 'Timp și preț',
      terms: [
        ['Două săptămâni', 'Din ziua în care am întrebările sau sarcinile și accesul, până ai raportul.'],
        ['De la 1.900 €', 'Pentru un asistent sau un agent, într-o limbă, fără TVA. Știi prețul exact înainte să începem.'],
        ['Circa trei ore de la expertul tău', 'Ca să confirme rezultatele corecte, singura parte pe care nu o pot face eu din afară.'],
      ],
      proofTitle: 'Unde am mai făcut asta',
      proof: [
        ['Un test-exemplu pe date publice', '1.190 de întrebări în română, puse unui mic demonstrator. Răspunsurile corecte au crescut de la 28% la 68% după două schimbări în căutare. Raportul întreg e legat la începutul paginii.'],
        ['DocChunker, biblioteca mea open source', 'Am testat cât dintr-un contract ajunge până la asistent, în cinci instrumente, inclusiv al meu, și am publicat scripturile împreună cu rezultatele.'],
        ['Sistem RAG de reglementări', 'Am arătat că metricile furnizorului erau greșite și am refăcut evaluarea pe date reale. Concluziile au schimbat strategia clientului.'],
        ['Procedurile interne ale unei bănci', 'Am construit un chunking ierarhic bottom-up pentru documente lungi. Recall-ul la regăsire s-a dublat.'],
        ['Asistent pentru documentația internă', 'RAG peste documentația internă a unei companii, extins cu interogări într-o bază de date de tip graf.'],
      ],
    },
  },
  {
    en: {
      slug: 'document-scanning-computer-vision',
      title: 'Document scanning and computer vision consultant',
      description: 'Computer vision that runs on ordinary phones: document detection, scanning and image matching. Independent consultant in Cluj-Napoca, Romania, working remotely.',
      h1: 'Computer vision that works on the phones people actually have.',
      lede: 'I build document scanning, detection and image matching models, and get them running inside your app, including on cheap devices.',
      card: { tag: 'Computer vision · Mobile', title: 'Document scanning and vision', text: 'Detection, scanning and image matching models that run inside your app, including on cheap phones.' },
      signsTitle: 'When this helps',
      signs: [
        'Your scanner works in the office and fails on real photos, bad light or cluttered tables.',
        'The model is accurate but too slow or too big for the phones your customers use.',
        'Hand-written image rules keep growing and nobody wants to touch them.',
      ],
      getTitle: 'What you get',
      get: [
        ['A measured starting point', 'How your current solution does on images it has never seen, before anything is replaced.'],
        ['A model sized for your devices', 'Tested for speed on a low-end phone, not only on a workstation.'],
        ['Integration into your app', 'Working code in your product, with the old rules removed.'],
      ],
      proofTitle: 'Where I have done this',
      proof: [
        ['Android document scanner, fintech', '99% pixel accuracy on unseen images, where the old detector managed about 70%. Preprocessing on a low-end phone went from 700–1000 ms to 30–50 ms. In production since April 2026.'],
        ['Image similarity for a blind study, healthcare', 'Detection and image embeddings with face anonymisation, plus a front end for blind evaluation.'],
      ],
    },
    ro: {
      slug: 'scanare-documente-computer-vision',
      title: 'Scanare de documente și computer vision',
      description: 'Computer vision care rulează pe telefoane obișnuite: detecție și scanare de documente, potrivire de imagini. Consultant independent în Cluj-Napoca.',
      h1: 'Computer vision care merge pe telefoanele pe care oamenii chiar le au.',
      lede: 'Construiesc modele pentru scanare de documente, detecție și potrivire de imagini și le pun să ruleze în aplicația ta, inclusiv pe telefoane ieftine.',
      card: { tag: 'Computer vision · Mobil', title: 'Scanare de documente și imagini', text: 'Modele de detecție, scanare și potrivire de imagini care rulează în aplicația ta, inclusiv pe telefoane ieftine.' },
      signsTitle: 'Când te ajută',
      signs: [
        'Scannerul merge la birou și dă greș pe poze reale, în lumină slabă sau pe mese aglomerate.',
        'Modelul e precis, dar prea lent sau prea mare pentru telefoanele clienților.',
        'Regulile de imagine scrise de mână se tot adună și nimeni nu mai vrea să umble la ele.',
      ],
      getTitle: 'Ce primești',
      get: [
        ['Un punct de plecare măsurat', 'Cum se descurcă soluția actuală pe imagini pe care nu le-a mai văzut, înainte să înlocuim ceva.'],
        ['Un model pe măsura dispozitivelor tale', 'Testat ca viteză pe un telefon slab, nu doar pe o stație de lucru.'],
        ['Integrare în aplicație', 'Cod funcțional în produsul tău, cu regulile vechi scoase.'],
      ],
      proofTitle: 'Unde am mai făcut asta',
      proof: [
        ['Scanner Android de documente, fintech', '99% acuratețe la nivel de pixel pe imagini noi, față de circa 70% la vechiul detector. Preprocesarea pe un telefon slab a scăzut de la 700–1000 ms la 30–50 ms. În producție din aprilie 2026.'],
        ['Similaritate de imagini pentru un studiu orb, sănătate', 'Detecție și embeddings de imagini, cu anonimizarea fețelor și o interfață pentru evaluarea în regim orb.'],
      ],
    },
  },
  {
    en: {
      slug: 'forecasting-anomaly-detection',
      title: 'Forecasting and anomaly detection consultant',
      description: 'Forecasting and anomaly detection on operational data, taken from notebook to production. Independent machine learning consultant in Cluj-Napoca, Romania.',
      h1: 'Forecasts and alerts your team can act on.',
      lede: 'I build forecasting and anomaly detection on time series, and take models that are stuck in a notebook into daily use.',
      card: { tag: 'Time series · Operations', title: 'Forecasting and anomaly detection', text: 'Predictions and alerts on your operational data, taken from notebook to daily use.' },
      signsTitle: 'When this helps',
      signs: [
        'Planning still runs on a spreadsheet and somebody\'s intuition.',
        'Problems are found after customers notice them.',
        'A promising model has been "almost ready" for months.',
      ],
      getTitle: 'What you get',
      get: [
        ['An honest baseline', 'Any model has to beat the simple method you use today. If it does not, I will tell you.'],
        ['A model tested the way it will be used', 'Only on data that would have been available at the time, so the results hold up later.'],
        ['A running system', 'Scheduled, monitored and documented on the platform you already have.'],
      ],
      proofTitle: 'Related work',
      proof: [
        ['Maintenance planning, telecoms', 'A system that stops planned maintenance from hitting diverse network circuits at the same time, over inventory data too big for memory. Dataiku and Snowflake.'],
        ['Physics research', 'Trained as a physicist (MPhys), with research at LHCb, CERN.'],
      ],
    },
    ro: {
      slug: 'prognoza-detectie-anomalii',
      title: 'Prognoză și detecție de anomalii',
      description: 'Prognoză și detecție de anomalii pe datele tale operaționale, din notebook până în producție. Consultant independent în machine learning, Cluj-Napoca.',
      h1: 'Prognoze și alerte pe baza cărora echipa ta poate acționa.',
      lede: 'Construiesc prognoze și detecție de anomalii pe serii de timp și duc în folosința zilnică modele rămase blocate într-un notebook.',
      card: { tag: 'Serii de timp · Operațiuni', title: 'Prognoză și detecție de anomalii', text: 'Predicții și alerte pe datele tale operaționale, din notebook până în folosința zilnică.' },
      signsTitle: 'Când te ajută',
      signs: [
        'Planificarea se face încă într-un Excel și din intuiția cuiva.',
        'Problemele se descoperă după ce le observă clienții.',
        'Un model promițător e „aproape gata” de luni de zile.',
      ],
      getTitle: 'Ce primești',
      get: [
        ['Un reper onest', 'Orice model trebuie să bată metoda simplă pe care o folosești azi. Dacă nu o bate, îți spun.'],
        ['Un model testat așa cum va fi folosit', 'Doar pe date care ar fi fost disponibile la momentul respectiv, ca rezultatele să se confirme și mai târziu.'],
        ['Un sistem care rulează', 'Programat, monitorizat și documentat, pe platforma pe care o ai deja.'],
      ],
      proofTitle: 'Proiecte înrudite',
      proof: [
        ['Planificarea mentenanței, telecom', 'Un sistem care împiedică lucrările simultane pe circuite de rețea redundante, peste date de inventar prea mari pentru memorie. Dataiku și Snowflake.'],
        ['Cercetare în fizică', 'Fizician de formare (MPhys), cu cercetare la LHCb, CERN.'],
      ],
    },
  },
];
