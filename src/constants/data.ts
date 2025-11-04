// Navigation Links
export const navLinks = [
  { id: 'home', text: 'Početna', url: '/' },
  { id: 'services', text: 'Usluge', url: '/services' },
  { id: 'about', text: 'O nama', url: '/about' },
  { id: 'portfolio', text: 'Portfolio', url: '/portfolio' },
  { id: 'pricing', text: 'Cijene', url: '/pricing' },
  { id: 'blog', text: 'Blog', url: '/blog' }
];

// Services Data
export const services = [
  {
    title: 'Izrada Web Stranica',
    description: 'Dizajniramo i razvijamo responzivne, visoko učinkovite web stranice koje izgledaju odlično na svim uređajima i pružaju iznimno korisničko iskustvo.',
    icon: 'Globe'
  },
  {
    title: 'E-commerce Rješenja',
    description: 'Gradimo moćne online trgovine sa sigurnim sustavima plaćanja, upravljanjem zalihama i sučeljima prilagođenim kupcima za povećanje vaše prodaje.',
    icon: 'ShoppingBag'
  },
  {
    title: 'Mobile-First Dizajn',
    description: 'Naši dizajni prioritiziraju mobilno iskustvo, osiguravajući da vaša web stranica radi besprijekorno na pametnim telefonima i tabletima.',
    icon: 'Smartphone'
  },
  {
    title: 'Web Aplikacije',
    description: 'Stvaramo prilagođene web aplikacije koje automatiziraju vaše poslovne procese i poboljšavaju operativnu učinkovitost.',
    icon: 'Code'
  },
  {
    title: 'Hosting i Implementacija',
    description: 'Pružamo pouzdana hosting rješenja i osiguravamo da je vaša web stranica pravilno implementirana, sigurna i uvijek dostupna vašim klijentima.',
    icon: 'Server'
  },
  {
    title: 'Održavanje i Podrška',
    description: 'Nudimo kontinuirano održavanje i usluge podrške kako bismo održali vašu web stranicu sigurnom, ažurnom i u besprijekornom radu.',
    icon: 'Refresh'
  }
];

// Pricing Plans - Web Stranice
export const websitePricingPlans = [
  {
    title: 'Basic Web Stranica',
    price: 450,
    description: 'Idealno za male tvrtke koje trebaju osnovnu web prisutnost',
    features: [
      { text: 'Do 3 stranice', included: true },
      { text: 'Responzivni dizajn', included: true },
      { text: 'Osnovna SEO optimizacija', included: true },
      { text: 'Kontakt forma', included: true },
      { text: 'SSL certifikat', included: true },
      { text: 'Besplatan hosting (1 godina)', included: true },
      { text: 'Besplatna .com domena (1 godina)', included: true },
      { text: 'CMS sustav', included: false },
      { text: 'Napredna analitika', included: false },
      { text: 'Prilagođene animacije', included: false }
    ]
  },
  {
    title: 'Premium Web Stranica',
    price: 800,
    description: 'Savršeno za rastuće tvrtke koje trebaju naprednije funkcije',
    features: [
      { text: 'Do 10 stranica', included: true },
      { text: 'Responzivni dizajn', included: true },
      { text: 'Napredna SEO optimizacija', included: true },
      { text: 'Napredne kontakt forme', included: true },
      { text: 'SSL certifikat', included: true },
      { text: 'Besplatan hosting (1 godina)', included: true },
      { text: 'Besplatna .com domena (1 godina)', included: true },
      { text: 'CMS sustav', included: true },
      { text: 'Google Analytics', included: true },
      { text: 'Prilagođene animacije', included: true }
    ],
    isPopular: true
  },
  {
    title: 'Advanced Web Stranica',
    price: 1200,
    description: 'Potpuno opremljeno rješenje za zahtjevne web projekte',
    features: [
      { text: 'Neograničen broj stranica', included: true },
      { text: 'Responzivni dizajn', included: true },
      { text: 'Kompletna SEO optimizacija', included: true },
      { text: 'Napredni obrasci i integracije', included: true },
      { text: 'SSL certifikat', included: true },
      { text: 'Besplatan hosting (1 godina)', included: true },
      { text: 'Besplatna .com domena (1 godina)', included: true },
      { text: 'Napredno CMS sučelje', included: true },
      { text: 'Detaljne analitike i izvještaji', included: true },
      { text: 'Premium animacije i efekti', included: true },
      { text: '2 mjeseca besplatnog održavanja', included: true }
    ]
  }
];

// Pricing Plans - Web Shopovi
export const ecommercePricingPlans = [
  {
    title: 'Basic Web Shop',
    price: 800,
    description: 'Početno rješenje za manje online trgovine',
    features: [
      { text: 'Do 50 proizvoda', included: true },
      { text: 'Responzivni dizajn', included: true },
      { text: 'Osnovna SEO optimizacija', included: true },
      { text: 'Osnovni sustav plaćanja', included: true },
      { text: 'SSL certifikat', included: true },
      { text: 'Besplatan hosting (1 godina)', included: true },
      { text: 'Besplatna .com domena (1 godina)', included: true },
      { text: 'Upravljanje zalihama', included: true },
      { text: '1 integracija s vanjskim sustavima', included: true },
      { text: 'Osnovne analitike prodaje', included: true },
      { text: 'Napredne analitike prodaje', included: false },
      { text: 'Prodaja u više država', included: false }
    ]
  },
  {
    title: 'Premium Web Shop',
    price: 1500,
    description: 'Napredno rješenje za rastuće online trgovine',
    features: [
      { text: 'Do 500 proizvoda', included: true },
      { text: 'Responzivni dizajn', included: true },
      { text: 'Napredna SEO optimizacija', included: true },
      { text: 'Višestruki načini plaćanja', included: true },
      { text: 'SSL certifikat', included: true },
      { text: 'Besplatan hosting (1 godina)', included: true },
      { text: 'Besplatna .com domena (1 godina)', included: true },
      { text: 'Napredno upravljanje zalihama', included: true },
      { text: 'Analitike prodaje i izvještaji', included: true },
      { text: 'Osnovna integracija (1 sustav)', included: true },
      { text: 'Međunarodna prodaja i dostava', included: true },
      { text: 'Višejezična podrška', included: true }
    ],
    isPopular: true
  },
  {
    title: 'Advanced Web Shop',
    price: 2500,
    description: 'Enterprise rješenje za velike online trgovine',
    features: [
      { text: 'Neograničen broj proizvoda', included: true },
      { text: 'Responzivni dizajn', included: true },
      { text: 'Kompletna SEO optimizacija', included: true },
      { text: 'Svi načini plaćanja + custom', included: true },
      { text: 'SSL certifikat', included: true },
      { text: 'Besplatan hosting (1 godina)', included: true },
      { text: 'Besplatna .com domena (1 godina)', included: true },
      { text: 'Enterprise upravljanje zalihama', included: true },
      { text: 'Napredne analitike i BI izvještaji', included: true },
      { text: 'Višestruke integracije (ERP, CRM)', included: true },
      { text: 'Globalna prodaja u sve države', included: true },
      { text: 'Potpuna lokalizacija i valute', included: true }
    ]
  }
];

// Pricing Plans - Web Aplikacije
export const webAppPricingPlans = [
  {
    title: 'Basic Web Aplikacija',
    price: 600,
    description: 'Jednostavna aplikacija (npr. kalkulator, jednostavna baza), responzivan dizajn',
    features: [
      { text: 'Jednostavna aplikacija', included: true },
      { text: 'Responzivni dizajn', included: true },
      { text: 'Osnovna funkcionalnost', included: true },
      { text: 'SSL certifikat', included: true },
      { text: 'Besplatan hosting (1 godina)', included: true },
      { text: 'Besplatna .com domena (1 godina)', included: true },
      { text: 'Autentifikacija korisnika', included: false },
      { text: 'Administracija', included: false },
      { text: 'Povezivanje s bazom podataka', included: false },
      { text: 'API integracija', included: false }
    ]
  },
  {
    title: 'Premium Web Aplikacija',
    price: 1200,
    description: 'Autentifikacija korisnika, administracija, povezivanje s bazom podataka, API integracija',
    features: [
      { text: 'Sve iz Basic paketa', included: true },
      { text: 'Autentifikacija korisnika', included: true },
      { text: 'Administracija', included: true },
      { text: 'Povezivanje s bazom podataka', included: true },
      { text: 'API integracija', included: true },
      { text: 'Napredne sigurnosne mjere', included: true },
      { text: 'Modularna arhitektura', included: true },
      { text: 'Napredna aplikacija po mjeri', included: false },
      { text: 'Složena logika', included: false },
      { text: 'Višerazinski korisnici', included: false }
    ],
    isPopular: true
  },
  {
    title: 'Advanced Web Aplikacija',
    price: 3500,
    description: 'Napredna aplikacija po mjeri, složena logika, višerazinski korisnici, sigurnosne mjere, održavanje uključeno 3 mjeseca',
    features: [
      { text: 'Sve iz Premium paketa', included: true },
      { text: 'Napredna aplikacija po mjeri', included: true },
      { text: 'Složena logika', included: true },
      { text: 'Višerazinski korisnici', included: true },
      { text: 'Napredne sigurnosne mjere', included: true },
      { text: 'Potpuno skalabilna arhitektura', included: true },
      { text: 'Višestruke API integracije', included: true },
      { text: 'Enterprise funkcionalnosti', included: true },
      { text: 'Održavanje uključeno 3 mjeseca', included: true },
      { text: 'Prioritetna podrška', included: true }
    ]
  }
];

// Legacy pricing plans for backward compatibility
export const pricingPlans = websitePricingPlans;

// Project Categories
export const projectCategories = [
  { id: 'websites', name: 'Web Stranice' },
  { id: 'e-commerce', name: 'E-trgovina' },
  { id: 'applications', name: 'Web Aplikacije' }
];

// Projects Data
export const projectsData = [
  {
    title: 'Soirée',
    description: 'Moderna e-commerce platforma za prodaju ekskluzivne ženske odjeće. Elegantni dizajn s naprednim funkcijama pretraživanja i personaliziranim preporukama.',
    image: '/Screenshot 2025-05-28 154650.png',
    category: 'e-commerce',
    tags: ['Web Shop', 'DPD integracija', 'SEO', 'CMS', 'Mobile Friendly'],
    url: 'https://soiree.com.hr',
    caseStudy: {
      challenge: 'Soirée je trebao modernu e-commerce platformu koja će privući mlade kupce i povećati online prodaju ekskluzivne ženske odjeće.',
      solution: 'Razvili smo elegantnu e-commerce platformu s naprednim funkcijama pretraživanja, personaliziranim preporukama i integriranim sustavom dostave.',
      results: [
        'Povećanje online prodaje za 85% u prvih 6 mjeseci',
        'Poboljšanje korisničkog iskustva s 40% bržim učitavanjem',
        'Integracija s DPD sustavom za praćenje dostave',
        'SEO optimizacija koja je povećala organički promet za 120%'
      ],
      technologies: ['React', 'Node.js', 'Stripe', 'DPD API', 'MongoDB'],
      duration: '8 tjedana',
      team: '3 developera, 1 dizajner, 1 projekt menadžer'
    }
  },
  {
    title: 'MyMy Concept',
    description: 'Ekskluzivni web shop za ručno izrađenu odjeću i torbe. Jedinstveni dizajn koji naglašava autentičnost i kvalitetu proizvoda.',
    image: '/Screenshot 2025-05-28 154741.png',
    category: 'e-commerce',
    tags: ['Web Shop', 'Handmade', 'SEO', 'CMS', 'Mobile Friendly'],
    url: 'https://mymyconcept.com',
    caseStudy: {
      challenge: 'MyMy Concept je trebao web shop koji će istaknuti autentičnost ručno izrađenih proizvoda i privući kupce koji cijene jedinstvenost.',
      solution: 'Kreirali smo elegantnu platformu s fokusom na vizualno prikazivanje proizvoda, priče o majstorima i sustav za upravljanje ograničenim serijama.',
      results: [
        'Povećanje prodaje ručno izrađenih proizvoda za 65%',
        'Poboljšanje engagement-a kupaca za 90%',
        'Implementacija sustava za praćenje dostupnosti proizvoda',
        'Integracija s društvenim mrežama za prikazivanje majstora'
      ],
      technologies: ['Vue.js', 'Laravel', 'PayPal', 'Instagram API', 'MySQL'],
      duration: '6 tjedana',
      team: '2 developera, 1 dizajner, 1 projekt menadžer'
    }
  },
  {
    title: 'PE Cosmetics',
    description: 'Premium e-commerce platforma za nizozemski brend trepavica. Nagrađivani brend godine 2024 s naprednim sustavom online kupovine.',
    image: '/Screenshot 2025-05-28 153634.png',
    category: 'e-commerce',
    tags: ['Web Shop', 'DPD integracija', 'SEO', 'CMS', 'Mobile Friendly'],
    url: 'https://www.pe-cosmetics.hr/',
    caseStudy: {
      challenge: 'PE Cosmetics je trebao premium e-commerce platformu koja će odražavati ekskluzivnost brenda i omogućiti prodaju u više europskih zemalja.',
      solution: 'Razvili smo sofisticiranu platformu s višejezičnim podrškom, naprednim sustavom plaćanja i integriranim sustavom dostave za Europu.',
      results: [
        'Proširenje na 5 europskih tržišta',
        'Povećanje međunarodne prodaje za 150%',
        'Implementacija sustava za upravljanje zalihama u realnom vremenu',
        'Integracija s više sustava plaćanja (iDEAL, SEPA, PayPal)'
      ],
      technologies: ['Next.js', 'Strapi', 'Stripe', 'DPD API', 'PostgreSQL'],
      duration: '10 tjedana',
      team: '4 developera, 2 dizajnera, 1 projekt menadžer'
    }
  },
  {
    title: 'Cipelice',
    description: 'Moderna e-commerce platforma za prodaju ženske obuće s naprednim funkcijama pretraživanja i personaliziranim preporukama.',
    image: 'https://i.imgur.com/Q4E3fc1.png',
    category: 'e-commerce',
    tags: ['Web Shop', 'DPD integracija', 'SEO', 'CMS', 'Mobile Friendly'],
    url: 'https://www.cipelice.com.hr',
    caseStudy: {
      challenge: 'Cipelice je trebao e-commerce platformu koja će omogućiti jednostavno pretraživanje i kupnju ženske obuće s naprednim sustavom preporuka.',
      solution: 'Kreirali smo intuitivnu platformu s naprednim sustavom filtriranja, personaliziranim preporukama i integriranim sustavom dostave.',
      results: [
        'Povećanje konverzije za 45%',
        'Smanjenje bounce rate-a za 30%',
        'Implementacija sustava za preporuke proizvoda',
        'Poboljšanje korisničkog iskustva s 50% bržim pretraživanjem'
      ],
      technologies: ['React', 'Node.js', 'Algolia', 'Stripe', 'MongoDB'],
      duration: '7 tjedana',
      team: '3 developera, 1 dizajner, 1 projekt menadžer'
    }
  },
  {
    title: 'Enzo Professional',
    description: 'Profesionalna web stranica za Enzo Professional s modernim dizajnom i naprednim funkcionalnostima.',
    image: 'https://i.imgur.com/fb0yXFG.png',
    category: 'websites',
    tags: ['Web Stranica', 'Profesionalni Dizajn', 'SEO', 'Mobile Friendly'],
    url: 'https://enzoprofessional.hr',
    caseStudy: {
      challenge: 'Enzo Professional je trebao profesionalnu web stranicu koja će odražavati njihovu ekspertizu u kozmetičkim uslugama i privući nove klijente.',
      solution: 'Razvili smo elegantnu web stranicu s fokusom na portfolio radova, sustav za online rezervacije i integraciju s društvenim mrežama.',
      results: [
        'Povećanje online rezervacija za 75%',
        'Poboljšanje vidljivosti na Google pretraživanju za 200%',
        'Implementacija sustava za upravljanje portfolio radovima',
        'Integracija s Instagram feed-om za prikazivanje radova'
      ],
      technologies: ['Next.js', 'Tailwind CSS', 'Strapi', 'Instagram API', 'PostgreSQL'],
      duration: '5 tjedana',
      team: '2 developera, 1 dizajner, 1 projekt menadžer'
    }
  },
  {
    title: 'Villa Adriatica',
    description: 'Napredna web aplikacija za apartmane u Dubrovniku s ugrađenim booking sustavom. Omogućuje gostima lako pretraživanje, rezervaciju i plaćanje smještaja online.',
    image: 'https://i.imgur.com/Gg4YAd5.png',
    category: 'applications',
    tags: ['Web Aplikacija', 'Booking Sustav', 'Online Rezervacije', 'Plaćanje', 'CMS', 'SEO', 'Mobile Friendly'],
    url: 'https://villaadriatica.online',
    status: 'testing',
    caseStudy: {
      challenge: 'Villa Adriatica je trebao kompleksnu booking aplikaciju koja će omogućiti gostima jednostavno rezerviranje apartmana i upravljanje smještajem.',
      solution: 'Razvili smo naprednu web aplikaciju s integriranim sustavom rezervacija, upravljanjem kalendarom i sustavom plaćanja.',
      results: [
        'Automatizacija procesa rezervacija za 90%',
        'Povećanje direktnih rezervacija za 120%',
        'Implementacija sustava za upravljanje više apartmana',
        'Integracija s sustavom plaćanja i automatskim potvrđivanjem'
      ],
      technologies: ['React', 'Node.js', 'Stripe', 'Calendar API', 'MongoDB'],
      duration: '12 tjedana',
      team: '4 developera, 1 dizajner, 1 projekt menadžer'
    }
  },
  {
    title: 'People & Culture',
    description: 'Profesionalna web stranica za HR konzultantsku tvrtku s integriranim sustavom za upravljanje sadržajem.',
    image: 'https://i.imgur.com/RIBB5Tb.png',
    category: 'websites',
    tags: ['Web Stranica', 'Napredna kontakt forma', 'SEO optimizacija', 'Mobile Friendly'],
    url: 'https://peopleculture.hr',
    caseStudy: {
      challenge: 'People & Culture je trebao profesionalnu web stranicu koja će odražavati njihovu ekspertizu u HR konzultacijama i privući nove klijente.',
      solution: 'Razvili smo elegantnu web stranicu s fokusom na usluge, case studies i naprednu kontakt formu za generiranje leadova.',
      results: [
        'Povećanje lead generacije za 60%',
        'Poboljšanje profesionalnog imidža brenda',
        'Implementacija sustava za upravljanje case studies',
        'Optimizacija za B2B tržište s naprednim formama'
      ],
      technologies: ['Next.js', 'Tailwind CSS', 'Strapi', 'Formspree', 'PostgreSQL'],
      duration: '4 tjedana',
      team: '2 developera, 1 dizajner, 1 projekt menadžer'
    }
  }
];

// Project Steps
export const projectSteps = [
  {
    title: "1. Inicijalni Razgovor",
    description: "Upoznajemo vaše potrebe, ciljeve i viziju projekta kroz detaljan razgovor."
  },
  {
    title: "2. Planiranje i Dizajn",
    description: "Razvijamo detaljnu strategiju i kreiramo vizualni identitet vaše web stranice."
  },
  {
    title: "3. Razvoj",
    description: "Implementiramo funkcionalnosti i gradimo vašu web stranicu koristeći najnovije tehnologije."
  },
  {
    title: "4. Testiranje",
    description: "Temeljito testiramo sve aspekte web stranice kako bismo osigurali besprijekorno funkcioniranje."
  },
  {
    title: "5. Lansiranje",
    description: "Postavljamo vašu web stranicu online i osiguravamo glatku tranziciju."
  },
  {
    title: "6. Podrška",
    description: "Pružamo kontinuiranu podršku i održavanje nakon lansiranja."
  }
];

// Testimonials
export const testimonials = [
  {
    name: 'Ana Kovač',
    position: 'CEO',
    company: 'Style Boutique',
    avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    text: 'M Core Solutions transformirao je našu online prisutnost s prekrasnom e-commerce platformom koja savršeno odražava estetiku našeg brenda. Naša prodaja porasla je za 70% od pokretanja nove stranice!',
    rating: 5
  },
  {
    name: 'Marko Novak',
    position: 'Marketing Director',
    company: 'Zagreb Finance',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    text: 'Tim M Core Solutions isporučio je web stranicu koja je nadmašila naša očekivanja. Njihova pažnja prema detaljima i razumijevanje naše industrije učinili su cijeli proces glatkim i uspješnim.',
    rating: 5
  },
  {
    name: 'Ivana Horvat',
    position: 'Vlasnica',
    company: 'Taste of Croatia',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    text: 'Naš sustav za naručivanje u restoranu potpuno je pojednostavio naše poslovanje. Korisničko sučelje dobilo je fantastične povratne informacije od naših kupaca, a administratorska nadzorna ploča čini upravljanje jednostavnim.',
    rating: 5
  },
  {
    name: 'Luka Perić',
    position: 'Osnivač',
    company: 'Modern Architects',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    text: 'Rad s M Core Solutions bio je izvrsno iskustvo od početka do kraja. Zaista su razumjeli našu viziju i stvorili portfolio web stranicu koja savršeno prikazuje naše arhitektonske projekte.',
    rating: 4
  }
];