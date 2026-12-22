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
  proofTitle: string;
  proof: [string, string][];
}

export const servicePath = (lang: Lang, slug: string) =>
  lang === 'ro' ? `/ro/servicii/${slug}/` : `/services/${slug}/`;

export const services: Record<Lang, ServiceCopy>[] = [
  {
    en: {
      slug: 'rag-audit',
      title: 'RAG audit and LLM evaluation, Romania and remote',
      description: 'Independent audit of your RAG or LLM system on your own documents and real questions. You get measured quality, the causes of wrong answers and a ranked list of fixes.',
      h1: 'Find out whether your RAG system really works.',
      lede: 'I test your AI assistant or document search on real questions from your own users, measure how often it gets them right, and show you what to fix first.',
      card: { tag: 'RAG · LLM evaluation', title: 'RAG audit', text: 'An independent test of your AI assistant or document search on real questions, with the causes of wrong answers and what to fix first.' },
      signsTitle: 'When this helps',
      signs: [
        'A vendor reports high accuracy, but your people do not trust the answers.',
        'The demo went well and the real documents did not.',
        'You are about to sign, extend or launch, and want an independent opinion first.',
      ],
      getTitle: 'What you get',
      get: [
        ['A test set built from real use', 'Questions your users actually ask, with the correct answers agreed with your experts. It stays with you for later releases.'],
        ['Retrieval and answers measured separately', 'So you know whether the system fails to find the right passage or finds it and still answers wrongly.'],
        ['A ranked list of fixes', 'Each with the failure it addresses, in plain language for management and in enough detail for the engineers.'],
        ['Help with the fixes, if you want it', 'I can implement them with your team, or hand over and leave.'],
      ],
      proofTitle: 'Where I have done this',
      proof: [
        ['Regulatory RAG system', "Showed the vendor's metrics were flawed and rebuilt the evaluation on real-world data. The findings changed the client's strategy."],
        ["A bank's internal procedures", 'Built bottom-up hierarchical chunking for long documents. Retrieval recall doubled.'],
        ['Internal knowledge assistant', "RAG over a company's internal documentation, extended with graph-database lookups."],
      ],
    },
    ro: {
      slug: 'audit-rag',
      title: 'Audit RAG și evaluare LLM pentru companii',
      description: 'Audit independent pentru sistemul tău RAG sau LLM, pe documentele tale și pe întrebări reale. Afli cât de des răspunde corect, de ce greșește și ce repari întâi.',
      h1: 'Află dacă sistemul tău RAG chiar funcționează.',
      lede: 'Testez asistentul AI sau căutarea în documente pe întrebări reale de la oamenii tăi, măsor cât de des răspunde corect și îți arăt ce merită reparat întâi.',
      card: { tag: 'RAG · Evaluare LLM', title: 'Audit RAG', text: 'Un test independent al asistentului AI sau al căutării în documente, pe întrebări reale, cu motivele pentru care greșește și ce repari întâi.' },
      signsTitle: 'Când te ajută',
      signs: [
        'Furnizorul raportează acuratețe mare, dar oamenii tăi nu au încredere în răspunsuri.',
        'Demo-ul a mers bine, documentele reale nu.',
        'Urmează să semnezi, să prelungești sau să lansezi și vrei întâi o părere independentă.',
      ],
      getTitle: 'Ce primești',
      get: [
        ['Un set de teste din utilizarea reală', 'Întrebări pe care utilizatorii chiar le pun, cu răspunsurile corecte stabilite împreună cu experții tăi. Rămâne la tine pentru versiunile următoare.'],
        ['Regăsirea și răspunsurile, măsurate separat', 'Ca să știi dacă sistemul nu găsește pasajul potrivit sau îl găsește și tot răspunde greșit.'],
        ['O listă de reparații, în ordinea importanței', 'Fiecare cu problema pe care o rezolvă, pe înțelesul managementului și cu destule detalii pentru ingineri.'],
        ['Ajutor la reparații, dacă vrei', 'Le pot implementa împreună cu echipa ta sau predau totul și mă retrag.'],
      ],
      proofTitle: 'Unde am mai făcut asta',
      proof: [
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
