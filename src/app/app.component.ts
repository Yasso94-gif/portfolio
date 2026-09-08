import { DOCUMENT } from '@angular/common';
import { AfterViewInit, Component, HostListener, Inject } from '@angular/core';

type Lang = 'fr' | 'en';

interface NavContent {
  accueil: string;
  services: string;
  news: string;
  realisations: string;
  contact: string;
}

interface HeroContent {
  brand: string;
  titleLine1: string;
  titleLine2: string;
  name: string;
  role: string;
  scrollHint: string;
}

interface AboutContent {
  label: string;
  heading: string;
  paragraphs: string[];
  photo: string;
}

interface ServiceIntroItem {
  key: 'electrique' | 'electronique' | 'electromecanique';
  title: string;
  icon: string;
  cta: string;
}

interface ServicesIntroContent {
  label: string;
  heading: string;
  lead: string;
  items: ServiceIntroItem[];
}

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

interface StatsContent {
  label: string;
  heading: string;
  items: StatItem[];
}

interface BrandLogo {
  name: string;
  image: string;
}

interface BureauEtudeContent {
  label: string;
  heading: string;
  paragraphs: string[];
  toolsLabel: string;
  tools: BrandLogo[];
}

interface NewsContent {
  label: string;
  heading: string;
  excerpt: string;
  image: string;
  cta: string;
}

interface SplitBlock {
  heading: string;
  items: string[];
  image: string;
  video?: string;
}

interface ElectriqueContent {
  heading: string;
  heroImage: string;
  equipmentLabel: string;
  equipment: BrandLogo[];
  powerStudy: SplitBlock;
  selection: SplitBlock;
  harness: SplitBlock;
}

interface ElectroniqueContent {
  heading: string;
  heroImage: string;
  navigation: SplitBlock;
  switchSystem: SplitBlock;
  switchGallery: string[];
  audio: SplitBlock;
}

interface ElectromecaniqueContent {
  heroImage: string;
  heading: string;
  generator: SplitBlock;
  watermaker: SplitBlock;
}

interface ServicesDetailContent {
  tabElectrique: string;
  tabElectronique: string;
  tabElectromecanique: string;
  electrique: ElectriqueContent;
  electronique: ElectroniqueContent;
  electromecanique: ElectromecaniqueContent;
}

interface GalleryItem {
  name: string;
  image: string;
}

interface RealisationsContent {
  label: string;
  heading: string;
  galleryLabel: string;
  gallery: GalleryItem[];
}

interface NewsDetailContent {
  label: string;
  heading: string;
  storyText: string;
  storyImage: string;
}

interface ContactContent {
  label: string;
  heading: string;
  lead: string;
  firstName: string;
  lastName: string;
  company: string;
  companyOptional: string;
  email: string;
  subject: string;
  message: string;
  submit: string;
}

interface FooterContent {
  tagline: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  brand: string;
  brandLine: string;
  rights: string;
}

interface Content {
  nav: NavContent;
  hero: HeroContent;
  about: AboutContent;
  servicesIntro: ServicesIntroContent;
  stats: StatsContent;
  bureauEtude: BureauEtudeContent;
  news: NewsContent;
  servicesDetail: ServicesDetailContent;
  realisations: RealisationsContent;
  newsDetail: NewsDetailContent;
  contact: ContactContent;
  footer: FooterContent;
}

interface Spark {
  left: number;
  delay: number;
  duration: number;
  size: number;
}

const STORAGE_KEY = 'site-lang';

const IMG = {
  aboutYacht: 'assets/site/about-yacht.jpg',
  iconElectrique: 'assets/site/icon-electrique.png',
  iconElectronique: 'assets/site/icon-electronique.png',
  iconElectromecanique: 'assets/site/icon-electromecanique.png',
  toolRhino: 'assets/site/tool-rhino.png',
  toolEmpirbus: 'assets/site/tool-empirbus.png',
  toolSolidworks: 'assets/site/tool-solidworks.png',
  toolAutocad: 'assets/site/tool-autocad.png',
  toolCoreldraw: 'assets/site/tool-coreldraw.png',
  toolSeeElectrical: 'assets/site/tool-see-electrical.png',
  toolDialux: 'assets/site/tool-dialux.png',
  news: 'assets/site/news-wama42xl.jpg',
  electricalHero: 'assets/site/electrical-hero.jpg',
  equipVictron: 'assets/site/equip-victron.png',
  equipGarmin: 'assets/site/equip-garmin.png',
  equipRaymarine: 'assets/site/equip-raymarine.png',
  equipEmpirbus: 'assets/site/equip-empirbus.png',
  equipMastervolt: 'assets/site/equip-mastervolt.png',
  equipFischerPanda: 'assets/site/equip-fischerpanda.png',
  equipBlueSea: 'assets/site/equip-bluesea.png',
  equipRoxtec: 'assets/site/equip-roxtec.png',
  equipMgDuff: 'assets/site/equip-mgduff.png',
  equipMarinco: 'assets/site/equip-marinco.png',
  powerStudyOnboard: 'assets/site/power-study-onboard.jpg',
  wiringDiagramE4: 'assets/site/wiring-diagram-e4.jpg',
  faisceauPanel: 'assets/site/faisceau-panel.jpg',
  electroniqueHero: 'assets/site/electronique-hero.jpg',
  electromecaniqueHero:'assets/site/electronique-hero.jpg',
  navigationPanel: 'assets/site/navigation-panel.jpg',
  switchPanelFinal: 'assets/site/switch-panel-final.jpg',
  switchHarnessBench: 'assets/site/switch-harness-bench.jpg',
  switchTestingBench: 'assets/site/switch-testing-bench.jpg',
  switchUiDesign: 'assets/site/switch-ui-design.jpg',
  audioFusionDiagram: 'assets/site/audio-fusion-diagram.jpg',
  generatorCoolant: 'assets/site/generator-coolant-diagram.jpg',
  watermaker: 'assets/site/watermaker-diagram.jpg',
  helmStationVideo: 'assets/site/helm-station.mp4',
  boatWama26s: 'assets/site/boat-wama-26s.jpg',
  boatWama27: 'assets/site/boat-wama-27.jpg',
  boatWama42xl: 'assets/site/boat-wama-42xl.jpg',
  boatOdsea49: 'assets/site/boat-odsea-49.jpg',
  boatOdsea55: 'assets/site/boat-odsea-55.jpg',
  boatOdsea64: 'assets/site/boat-odsea-64.jpg',

};

const TOOLS: BrandLogo[] = [
  { name: 'Rhino 3D', image: IMG.toolRhino },
  { name: 'EmpirBus', image: IMG.toolEmpirbus },
  { name: 'SolidWorks', image: IMG.toolSolidworks },
  { name: 'AutoCAD', image: IMG.toolAutocad },
  { name: 'CorelDRAW', image: IMG.toolCoreldraw },
  { name: 'SEE Electrical Expert', image: IMG.toolSeeElectrical },
  { name: 'DIALux', image: IMG.toolDialux },
];

const EQUIPMENT: BrandLogo[] = [
  { name: 'Victron Energy', image: IMG.equipVictron },
  { name: 'Garmin', image: IMG.equipGarmin },
  { name: 'Raymarine', image: IMG.equipRaymarine },
  { name: 'EmpirBus', image: IMG.equipEmpirbus },
  { name: 'Mastervolt', image: IMG.equipMastervolt },
  { name: 'Fischer Panda', image: IMG.equipFischerPanda },
  { name: 'Blue Sea Systems', image: IMG.equipBlueSea },
  { name: 'Roxtec', image: IMG.equipRoxtec },
  { name: 'MG Duff', image: IMG.equipMgDuff },
  { name: 'Marinco', image: IMG.equipMarinco },
];

const GALLERY: { name: string; image: string }[] = [
  { name: 'WAMA 26 S', image: IMG.boatWama26s },
  { name: 'ODSEA 55', image: IMG.boatOdsea55 },
  { name: 'WAMA 27', image: IMG.boatWama27 },
  { name: 'ODSEA 49', image: IMG.boatOdsea49 },
  { name: 'WAMA 42 XL', image: IMG.boatWama42xl },
  { name: 'ODSEA 64', image: IMG.boatOdsea64 },
];

const SWITCH_GALLERY: string[] = [
  IMG.switchPanelFinal,
  IMG.switchHarnessBench,
  IMG.switchTestingBench,
  IMG.switchUiDesign,
];

const CONTENT: Record<Lang, Content> = {
  fr: {
    nav: {
      accueil: 'Accueil',
      services: 'Services',
      news: 'Actualités',
      realisations: 'Réalisations',
      contact: 'Contact',
    },
    hero: {
      brand: 'Navelectron',
      titleLine1: 'Solutions Électriques',
      titleLine2: '& Électroniques Navales',
      name: 'Yassine Ben Omrane',
      role: 'Ingénieur Électrique & Électronique Naval',
      scrollHint: 'Découvrir',
    },
    about: {
      label: 'À Propos',
      heading: "Un bureau d'études électriques et électroniques navales",
      paragraphs: [
        "NAVELECTRON est un bureau d'études spécialisé en électricité et électronique navales, basé en Tunisie. Notre expérience a débuté en 2020 et nous avons depuis travaillé sur la majorité des types de yachts présents sur le marché — bateaux à moteur, bateaux électriques et voiliers.",
        "Nos ingénieurs qualifiés accompagnent les projets maritimes avec une expertise technique adaptée aux exigences de l'industrie nautique. Grâce à une démarche de formation continue, nous restons à jour sur les dernières technologies et évolutions du secteur. Nos études sont réalisées conformément aux principales normes internationales, notamment CE et ABYC.",
        "Notre objectif est de fournir des dossiers électriques complets, précis et approfondis, afin de faciliter chaque étape de l'installation. Nous anticipons les détails techniques pour garantir aux installateurs une exécution fluide, fiable et efficace, tout en assurant la performance et la sécurité du bateau.",
      ],
      photo: IMG.aboutYacht,
    },
    servicesIntro: {
      label: 'Nos Services',
      heading: 'Nos spécialisations',
      lead: "Qu'il s'agisse d'un refit complet ou d'une nouvelle construction navale, NAVELECTRON réalise des études électriques et électroniques sur mesure pour tous types de projets nautiques. Forts d'une expérience acquise sur le terrain et face à des défis techniques variés, nos ingénieurs conçoivent des solutions fiables, précises et adaptées aux exigences de chaque bateau, du concept initial jusqu'à l'installation finale.",
      items: [
        { key: 'electrique', title: 'Électrique', icon: IMG.iconElectrique, cta: 'Découvrir' },
        { key: 'electronique', title: 'Électronique', icon: IMG.iconElectronique, cta: 'Découvrir' },
        { key: 'electromecanique', title: 'Électromécanique', icon: IMG.iconElectromecanique, cta: 'Découvrir' },
      ],
    },
    stats: {
      label: 'Navelectron en Quelques Chiffres',
      heading: 'La confiance se mesure en projets menés à bien',
      items: [
        { value: 8, suffix: '', label: 'Yachts étudiés' },
        { value: 95, suffix: '%', label: 'Clients satisfaits' },
        { value: 30, suffix: '', label: 'Partenaires et fournisseurs' },
      ],
    },
    bureauEtude: {
      label: "Bureau d'Étude",
      heading: 'Des dossiers clairs pour une installation sans ambiguïté',
      paragraphs: [
        "Notre approche d'étude repose sur une règle essentielle : fournir au chantier naval ou à l'atelier de refit tous les détails nécessaires à une installation fluide, structurée et sans ambiguïté. Nos schémas, clairs et faciles à comprendre, permettent une exécution rapide tout en assurant une méthodologie précise à chaque étape.",
        "Forts de notre expérience, nous utilisons des logiciels professionnels de conception 2D et 3D ainsi que des outils de calcul spécialisés. Nous avons également développé nos propres outils de calcul afin d'obtenir des résultats au plus près des conditions réelles d'installation et de fonctionnement.",
      ],
      toolsLabel: 'Nos outils et logiciels',
      tools: TOOLS,
    },
    news: {
      label: 'Actualités',
      heading: 'WAMA 42 XL — Multihull of the Year 2026',
      excerpt: "Fiers d'avoir contribué au projet WAMA 42 XL en intégrant les dernières technologies de l'électricité navale, avec une installation innovante pensée pour le confort et la sécurité à bord.",
      image: IMG.news,
      cta: 'En savoir plus',
    },
    servicesDetail: {
      tabElectrique: 'Électrique',
      tabElectronique: 'Électronique',
      tabElectromecanique: 'Électromécanique',
      electrique: {
        heading: 'Ingénierie Électrique',
        heroImage: IMG.electricalHero,
        equipmentLabel: 'Expérience avec les équipements',
        equipment: EQUIPMENT,
        powerStudy: {
          heading: 'Power Study',
          items: [
            "Création de cahiers des charges adaptés aux besoins du client",
            'Bilan énergétique',
            'Schéma général de distribution de puissance',
            'Schémas électriques multifilaires',
            'Calcul et référencement des sections de câbles',
            "Calcul d'éclairage",
            'Intégration 3D',
            'Assistance en production',
            'Visite à bord, déplacement sur toute la côte méditerranéenne, USA ou Asie',
          ],
          image: IMG.powerStudyOnboard,
        },
        selection: {
          heading: 'Sélection des équipements électriques',
          items: [
            'Équipements de puissance',
            'Câbles et accessoires de câblage',
            "Sources d'énergie : solaire, générateur et hydrogénération",
            "Équipements d'éclairage",
            'Prises de courant',
            'Équipements de protection et de commutation',
            'Boutons et interfaces de commande',
            'Busbars et systèmes de distribution électrique',
          ],
          image: IMG.wiringDiagramE4,
        },
        harness: {
          heading: 'Faisceau électrique',
          items: [
            'Conception de schémas de câblage sous forme de faisceaux électriques optimisés',
            'Modélisation 3D des faisceaux électriques',
            "Proposition d'une méthode de fabrication claire et adaptée à l'atelier",
            "Guide d'installation des faisceaux à bord",
            'Liste détaillée des connecteurs et fiches de branchement pour chaque branche du faisceau',
          ],
          image: IMG.faisceauPanel,
        },
      },
      electronique: {
        heading: 'Ingénierie Électronique',
        heroImage: IMG.electroniqueHero,
        navigation: {
          heading: 'Système de navigation',
          items: [
            'Conception des schémas de câblage NMEA 2000',
            'Sélection des équipements électroniques : MFD, radar, AIS, VHF, pilote automatique…',
            'Implantation et intégration 3D des équipements à bord',
            'Conception des schémas de câblage Ethernet et réseau marin',
          ],
          image: IMG.navigationPanel,
          video: IMG.helmStationVideo,
        },
        switchSystem: {
          heading: 'Système de commande par modules Switch',
          items: [
            'Étude et définition du nombre de modules nécessaires',
            'Implantation des modules dans des emplacements stratégiques à bord',
            'Conception du schéma de câblage sous forme de faisceau électrique',
            "Création d'une interface personnalisée pour contrôler l'éclairage, les équipements mécaniques et les fonctions sur mesure",
            'Visualisation centralisée des alarmes et des niveaux des réservoirs',
          ],
          image: IMG.switchPanelFinal,
        },
        switchGallery: SWITCH_GALLERY,
        audio: {
          heading: 'Système audio',
          items: [
            'Étude du système audio selon les zones à sonoriser et leur configuration : intérieur, extérieur ou mixte',
            'Sélection des équipements, des points de diffusion et des sources audio selon les besoins du projet',
            "Définition du système d'amplification et des solutions de contrôle audio",
            'Implantation et intégration 3D des équipements à bord',
            "Conception d'un schéma de câblage détaillé",
          ],
          image: IMG.audioFusionDiagram,
        },
      },
      electromecanique: {
        heading: 'Ingénierie Électromécanique',
        heroImage: IMG.electromecaniqueHero,
        generator: {
          heading: 'Générateur',
          items: [
            "Calcul de la puissance nécessaire du générateur selon le bilan énergétique du bateau",
            'Sélection du type de générateur et des équipements associés',
            'Conception des schémas de raccordement carburant, eau de refroidissement et échappement',
            'Conception du schéma de câblage électrique détaillé',
          ],
          image: IMG.generatorCoolant,
        },
        watermaker: {
          heading: 'Watermaker / Dessalinisateur',
          items: [
            "Assistance au choix du système selon les besoins en eau douce du bateau",
            'Conception du schéma de raccordement hydraulique',
            'Conception du schéma de branchement électrique détaillé',
          ],
          image: IMG.watermaker,
        },
      },
    },
    realisations: {
      label: 'Réalisations',
      heading: 'Nos projets prennent vie en mer',
      galleryLabel: 'Nos derniers projets',
      gallery: GALLERY,
    },
    newsDetail: {
      label: 'Actualités',
      heading: 'WAMA 42 XL',
      storyText: "Nous sommes fiers d'avoir contribué au projet WAMA 42 XL, en intégrant les dernières technologies de l'électricité navale. Notre mission a été de concevoir une installation innovante, pensée pour simplifier l'utilisation du bateau tout en renforçant le confort et la sécurité à bord. Le WAMA 42 XL est équipé du système EmpirBus de Garmin, offrant une gestion centralisée et intelligente des fonctions du bateau. Environ 70 % du câblage a été étudié sous forme de faisceaux électriques optimisés, afin d'assurer une installation plus fiable, plus claire et plus efficace. Cette combinaison d'expertise, d'ingénierie et d'innovation apporte une réelle valeur ajoutée au projet.",
      storyImage: IMG.news,
    },
    contact: {
      label: 'Contact',
      heading: 'Contactez-nous',
      lead: "Un projet de yacht, un refit ou une question technique ? Parlons de votre installation électrique et électronique.",
      firstName: 'Prénom',
      lastName: 'Nom',
      company: 'Société',
      companyOptional: '(facultatif)',
      email: 'Adresse e-mail',
      subject: 'Objet',
      message: 'Message',
      submit: 'Envoyer',
    },
    footer: {
      tagline: "Concevons ensemble un yacht sûr, efficace et prêt à construire.",
      name: 'Yassine Ben Omrane',
      role: 'Ingénieur Électrique & Électronique Naval',
      phone: '+216 22 619 476',
      email: 'med.yassine.ben.omrane@gmail.com',
      brand: 'Navelectron',
      brandLine: 'Marine Electrical & Electronic Solutions',
      rights: 'Tous droits réservés',
    },
  },
  en: {
    nav: {
      accueil: 'Home',
      services: 'Services',
      news: 'News',
      realisations: 'Projects',
      contact: 'Contact',
    },
    hero: {
      brand: 'Navelectron',
      titleLine1: 'Marine Electrical',
      titleLine2: '& Electronic Solutions',
      name: 'Yassine Ben Omrane',
      role: 'Naval Electrical & Electronics Engineer',
      scrollHint: 'Discover',
    },
    about: {
      label: 'About',
      heading: 'A naval electrical & electronics engineering office',
      paragraphs: [
        'NAVELECTRON is a naval electrical and electronics engineering office based in Tunisia. Our experience began in 2020, and we have since worked on most types of yachts on the market — motor yachts, electric boats and sailing yachts.',
        'Our qualified engineers support maritime projects with technical expertise tailored to the demands of the yachting industry. Through continuous training, we stay current with the latest technologies and developments in the sector. Our studies are carried out in line with leading international standards, including CE and ABYC.',
        "Our goal is to deliver complete, precise and thorough electrical packages that make every stage of installation easier. We anticipate technical details to give installers a smooth, reliable and efficient build, while guaranteeing the boat's performance and safety.",
      ],
      photo: IMG.aboutYacht,
    },
    servicesIntro: {
      label: 'Our Services',
      heading: 'Our specialisations',
      lead: "Whether a complete refit or a new-build project, NAVELECTRON delivers tailor-made electrical and electronic studies for every type of yachting project. Backed by field experience and a wide range of technical challenges, our engineers design reliable, precise solutions suited to each boat's requirements, from initial concept to final installation.",
      items: [
        { key: 'electrique', title: 'Electrical', icon: IMG.iconElectrique, cta: 'Discover' },
        { key: 'electronique', title: 'Electronics', icon: IMG.iconElectronique, cta: 'Discover' },
        { key: 'electromecanique', title: 'Electromechanical', icon: IMG.iconElectromecanique, cta: 'Discover' },
      ],
    },
    stats: {
      label: 'Navelectron in a Few Numbers',
      heading: 'Trust measured in completed projects',
      items: [
        { value: 8, suffix: '', label: 'Yachts engineered' },
        { value: 95, suffix: '%', label: 'Satisfied clients' },
        { value: 30, suffix: '', label: 'Partners & suppliers' },
      ],
    },
    bureauEtude: {
      label: 'Engineering Office',
      heading: 'Clear packages for an unambiguous installation',
      paragraphs: [
        'Our engineering approach rests on one essential rule: giving the shipyard or refit workshop every detail needed for a smooth, structured and unambiguous installation. Our diagrams, clear and easy to follow, allow fast execution while ensuring a precise methodology at every stage.',
        'Drawing on our experience, we use professional 2D and 3D design software as well as specialised calculation tools. We have also developed our own calculation tools to obtain results as close as possible to real installation and operating conditions.',
      ],
      toolsLabel: 'Our tools & software',
      tools: TOOLS,
    },
    news: {
      label: 'News',
      heading: 'WAMA 42 XL — Multihull of the Year 2026',
      excerpt: 'Proud to have contributed to the WAMA 42 XL project, integrating the latest marine electrical technologies through an innovative installation designed for comfort and safety on board.',
      image: IMG.news,
      cta: 'Learn more',
    },
    servicesDetail: {
      tabElectrique: 'Electrical',
      tabElectronique: 'Electronics',
      tabElectromecanique: 'Electromechanical',
      electrique: {
        heading: 'Electrical Engineering',
        heroImage: IMG.electricalHero,
        equipmentLabel: 'Experience with the equipment',
        equipment: EQUIPMENT,
        powerStudy: {
          heading: 'Power Study',
          items: [
            'Creating specifications tailored to client needs',
            'Energy balance',
            'General power distribution diagram',
            'Multi-wire electrical schematics',
            'Cable section calculation and referencing',
            'Lighting calculation',
            '3D integration',
            'Production assistance',
            'On-board visits, travel across the Mediterranean coast, the USA or Asia',
          ],
          image: IMG.powerStudyOnboard,
        },
        selection: {
          heading: 'Electrical Equipment Selection',
          items: [
            'Power equipment',
            'Cables and wiring accessories',
            'Energy sources: solar, generator and hydro-generation',
            'Lighting equipment',
            'Power outlets',
            'Protection and switching equipment',
            'Buttons and control interfaces',
            'Busbars and electrical distribution systems',
          ],
          image: IMG.wiringDiagramE4,
        },
        harness: {
          heading: 'Wiring Harness',
          items: [
            'Designing wiring diagrams as optimised electrical harnesses',
            '3D modelling of electrical harnesses',
            'Proposing a clear manufacturing method suited to the workshop',
            'On-board harness installation guide',
            'Detailed list of connectors and terminal sheets for each harness branch',
          ],
          image: IMG.faisceauPanel,
        },
      },
      electronique: {
        heading: 'Electronics Engineering',
        heroImage: IMG.electroniqueHero,
        navigation: {
          heading: 'Navigation System',
          items: [
            'Designing NMEA 2000 wiring diagrams',
            'Selecting electronic equipment: MFD, radar, AIS, VHF, autopilot…',
            '3D layout and integration of on-board equipment',
            'Designing Ethernet and marine network wiring diagrams',
          ],
          image: IMG.navigationPanel,
          video: IMG.helmStationVideo,
        },
        switchSystem: {
          heading: 'Switch Module Control System',
          items: [
            'Study and definition of the number of modules required',
            'Placement of modules in strategic on-board locations',
            'Designing the wiring diagram as an electrical harness',
            'Creating a custom interface to control lighting, mechanical equipment and bespoke functions',
            'Centralised monitoring of alarms and tank levels',
          ],
          image: IMG.switchPanelFinal,
        },
        switchGallery: SWITCH_GALLERY,
        audio: {
          heading: 'Audio System',
          items: [
            'Audio system study by zone and configuration: interior, exterior or mixed',
            'Selecting equipment, speaker points and audio sources to fit the project',
            'Defining the amplification system and audio control solutions',
            '3D layout and integration of on-board equipment',
            'Designing a detailed wiring diagram',
          ],
          image: IMG.audioFusionDiagram,
        },
      },
      electromecanique: {
        heading: 'Electromechanical Engineering',
        heroImage: IMG.electromecaniqueHero,
        generator: {
          heading: 'Generator',
          items: [
            "Calculating the generator power required from the boat's energy balance",
            'Selecting the generator type and associated equipment',
            'Designing fuel, cooling water and exhaust connection diagrams',
            'Designing the detailed electrical wiring diagram',
          ],
          image: IMG.generatorCoolant,
        },
        watermaker: {
          heading: 'Watermaker / Desalinator',
          items: [
            "Assistance choosing the system based on the boat's fresh-water needs",
            'Designing the hydraulic connection diagram',
            'Designing the detailed electrical connection diagram',
          ],
          image: IMG.watermaker,
        },
      },
    },
    realisations: {
      label: 'Projects',
      heading: 'Our projects come to life at sea',
      galleryLabel: 'Our latest projects',
      gallery: GALLERY,
    },
    newsDetail: {
      label: 'News',
      heading: 'WAMA 42 XL',
      storyText: "We are proud to have contributed to the WAMA 42 XL project, integrating the latest marine electrical technologies. Our mission was to design an innovative installation conceived to simplify the boat's use while enhancing comfort and safety on board. The WAMA 42 XL is fitted with Garmin's EmpirBus system, offering centralised, intelligent management of the boat's functions. About 70% of the wiring was engineered as optimised electrical harnesses, ensuring a more reliable, clearer and more efficient installation. This combination of expertise, engineering and innovation brings real added value to the project.",
      storyImage: IMG.news,
    },
    contact: {
      label: 'Contact',
      heading: 'Get in Touch',
      lead: "A yacht project, a refit, or a technical question? Let's talk about your electrical and electronic installation.",
      firstName: 'First name',
      lastName: 'Last name',
      company: 'Company',
      companyOptional: '(optional)',
      email: 'Email address',
      subject: 'Subject',
      message: 'Message',
      submit: 'Send',
    },
    footer: {
      tagline: "Let's engineer a yacht that is safe, efficient and ready to build.",
      name: 'Yassine Ben Omrane',
      role: 'Naval Electrical & Electronics Engineer',
      phone: '+216 22 619 476',
      email: 'med.yassine.ben.omrane@gmail.com',
      brand: 'Navelectron',
      brandLine: 'Marine Electrical & Electronic Solutions',
      rights: 'All rights reserved',
    },
  },
};

type ServiceKey = 'electrique' | 'electronique' | 'electromecanique';
type View = 'home' | 'services' | 'news' | 'realisations';
type NavTarget = 'hero' | 'services' | 'news' | 'realisations' | 'contact';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements AfterViewInit {
  lang: Lang = 'fr';
  switching = false;
  showBackToTop = false;
  mobileNavOpen = false;
  currentView: View = 'home';
  activeService: ServiceKey = 'electrique';
  readonly year = new Date().getFullYear();

  lightboxSrc: string | null = null;
  lightboxAlt = '';

  statValues: number[] = [];
  private statsAnimated = false;

  readonly sparks: Spark[] = Array.from({ length: 20 }, () => ({
    left: Math.random() * 100,
    delay: Math.random() * 14,
    duration: 9 + Math.random() * 9,
    size: 1 + Math.random() * 2.4,
  }));

  constructor(@Inject(DOCUMENT) private readonly document: Document) {
    this.lang = this.loadLang();
    this.document.documentElement.lang = this.lang;
    this.statValues = CONTENT[this.lang].stats.items.map(() => 0);
  }

  get content(): Content {
    return CONTENT[this.lang];
  }

  setLang(next: Lang): void {
    if (next === this.lang) { return; }
    this.switching = true;
    window.setTimeout(() => {
      this.lang = next;
      this.document.documentElement.lang = next;
      this.switching = false;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* stockage indisponible : on ignore silencieusement */
      }
    }, 200);
  }

  setActiveService(key: ServiceKey): void {
    this.activeService = key;
    window.setTimeout(() => this.observeReveals(), 0);
  }

  goToServiceView(key: ServiceKey): void {
    this.activeService = key;
    this.currentView = 'services';
    this.closeMobileNav();
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      this.observeReveals();
    }, 0);
  }

  goTo(target: NavTarget): void {
    this.closeMobileNav();
    if (target === 'services' || target === 'news' || target === 'realisations') {
      this.currentView = target;
      window.setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
        this.observeReveals();
      }, 0);
      return;
    }
    const scrollToId = () => {
      const el = this.document.getElementById(target);
      el?.scrollIntoView({ behavior: 'smooth' });
    };
    if (this.currentView !== 'home') {
      this.currentView = 'home';
      window.setTimeout(() => {
        this.observeReveals();
        scrollToId();
      }, 0);
    } else {
      scrollToId();
    }
  }

  toggleMobileNav(): void {
    this.mobileNavOpen = !this.mobileNavOpen;
  }

  closeMobileNav(): void {
    this.mobileNavOpen = false;
  }

  openLightbox(src: string, alt: string = ''): void {
    this.lightboxSrc = src;
    this.lightboxAlt = alt;
  }

  closeLightbox(): void {
    this.lightboxSrc = null;
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeLightbox();
  }

  private observer: IntersectionObserver | null = null;

  ngAfterViewInit(): void {
    const win = this.document.defaultView;
    if (!win || typeof win.IntersectionObserver === 'undefined') {
      this.document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in-view'));
      this.animateStats();
      return;
    }
    this.observer = new win.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            if (entry.target.classList.contains('stats-trigger')) {
              this.animateStats();
            }
            this.observer?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -60px 0px' }
    );
    this.observeReveals();
  }

  private observeReveals(): void {
    if (!this.observer) { return; }
    this.document.querySelectorAll('.reveal:not(.in-view)').forEach((el) => this.observer!.observe(el));
  }

  trackByIndex(index: number): number {
    return index;
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showBackToTop = window.scrollY > window.innerHeight * 0.8;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  sendMail(form: HTMLFormElement): void {
    const data = new FormData(form);
    const get = (key: string) => (data.get(key) as string | null)?.trim() ?? '';
    const c = this.content.contact;
    const subjectLine = `${c.subject}: ${get('subject')}`.trim();
    const bodyLines = [
      `${c.firstName} / ${c.lastName}: ${get('firstName')} ${get('lastName')}`,
      `${c.company}: ${get('company') || '-'}`,
      `${c.email}: ${get('email')}`,
      '',
      get('message'),
    ];
    const mailto = `mailto:${this.content.footer.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = mailto;
  }

  private animateStats(): void {
    if (this.statsAnimated) { return; }
    this.statsAnimated = true;
    const targets = this.content.stats.items.map((it) => it.value);
    const duration = 1800;
    const start = performance.now();
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      this.statValues = targets.map((target) => Math.round(target * eased));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        this.statValues = targets.slice();
      }
    };
    requestAnimationFrame(step);
  }

  private loadLang(): Lang {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'fr' || saved === 'en') { return saved; }
    } catch {
      /* stockage indisponible : on garde la langue par défaut */
    }
    return 'fr';
  }
}
