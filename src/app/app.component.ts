import { DOCUMENT } from '@angular/common';
import { AfterViewInit, Component, HostListener, Inject } from '@angular/core';

type Lang = 'fr' | 'en';

interface HeroContent {
  brand: string;
  titleLine1: string;
  titleLine2: string;
  name: string;
  role: string;
  scrollHint: string;
}

interface Pillar {
  title: string;
  text: string;
}

interface Figure {
  image: string;
  caption: string;
}

interface FoundationContent {
  label: string;
  heading: string;
  lead: string;
  pillars: Pillar[];
  figure: Figure;
}

interface Vessel {
  title: string;
  image: string;
}

interface AboutContent {
  label: string;
  heading: string;
  lead: string;
  vessels: Vessel[];
  figures: Figure[];
}

interface Step {
  number: string;
  title: string;
}

interface MethodologyContent {
  label: string;
  heading: string;
  steps: Step[];
}

interface ExpertiseItem {
  title: string;
  text: string;
}

interface Callout {
  label: string;
  text: string;
}

interface EnergyContent {
  label: string;
  heading: string;
  items: ExpertiseItem[];
  callout: Callout;
  photo: string;
}

interface SolarContent {
  label: string;
  heading: string;
  items: Pillar[];
  photo: string;
}

interface CompareItem {
  title: string;
  points: string[];
  image: string;
}

interface DistributionContent {
  label: string;
  heading: string;
  items: CompareItem[];
}

interface SmartContent {
  label: string;
  heading: string;
  items: Pillar[];
  photo: string;
}

interface EngineeringContent {
  label: string;
  heading: string;
  items: Pillar[];
  photo: string;
}

interface ProductionContent {
  label: string;
  heading: string;
  lead: string;
  items: Pillar[];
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
  hero: HeroContent;
  foundation: FoundationContent;
  about: AboutContent;
  methodology: MethodologyContent;
  energy: EnergyContent;
  solar: SolarContent;
  distribution: DistributionContent;
  smart: SmartContent;
  engineering: EngineeringContent;
  production: ProductionContent;
  footer: FooterContent;
}

interface Spark {
  left: number;
  delay: number;
  duration: number;
  size: number;
}

const STORAGE_KEY = 'site-lang';

const VESSEL_IMAGES = {
  motor: 'assets/photos portfolio/ChatGPT Image 1 sept. 2026, 16_16_45.png',
  sailing: 'assets/photos portfolio/ChatGPT Image 1 sept. 2026, 16_18_19.png',
  electric: 'assets/photos portfolio/ChatGPT Image 1 sept. 2026, 16_21_03.png',
};

const DIAGRAM_IMAGES = {
  busbar: 'assets/photos portfolio/ChatGPT Image 2 sept. 2026, 00_54_49.png',
  wiring: 'assets/diagrams/wiring-harness.jpg',
  loadTable: 'assets/diagrams/electrical-load-table.jpg',
  energyInstall: 'assets/diagrams/energy-installation.png',
  solarCatamaran: 'assets/diagrams/solar-catamaran.jpg',
  distributionPanel: 'assets/diagrams/distribution-panel.png',
  empirbusModule: 'assets/diagrams/empirbus-module.png',
  smartYachtUi: 'assets/diagrams/smart-yacht-ui.png',
  boatMapping: 'assets/diagrams/boat-2d-mapping.jpg',
};

const CONTENT: Record<Lang, Content> = {
  fr: {
    hero: {
      brand: 'Navelectron',
      titleLine1: 'Solutions Électriques',
      titleLine2: '& Électroniques Navales',
      name: 'Yassine Ben Omrane',
      role: 'Ingénieur Électrique & Électronique Naval',
      scrollHint: 'Découvrir',
    },
    foundation: {
      label: 'Fondation de la Marque',
      heading: "Un partenaire unique pour l'architecture électrique complète.",
      lead: "Conçu pour rassurer armateurs, chantiers navals et chefs de projet dès le premier échange.",
      pillars: [
        { title: 'Énergie & Stockage', text: "Conception de l'énergie, de la puissance et du stockage" },
        { title: 'Électronique Marine', text: 'Électronique marine et pilotage intelligent' },
        { title: 'Intégration 3D', text: 'Intégration 3D, câblage et documentation de production' },
      ],
      figure: {
        image: DIAGRAM_IMAGES.busbar,
        caption: 'Exemple — Architecture de distribution basse tension',
      },
    },
    about: {
      label: 'À Propos',
      heading: "Une ingénierie électrique qui part de scénarios d'exploitation réels.",
      lead: "Nous concevons des systèmes électriques et électroniques complets pour yachts à moteur, catamarans à voile et unités électriques — des besoins énergétiques jusqu'à la documentation prête pour l'installation.",
      vessels: [
        { title: 'Yachts à Moteur', image: VESSEL_IMAGES.motor },
        { title: 'Voiliers', image: VESSEL_IMAGES.sailing },
        { title: 'Yachts Électriques', image: VESSEL_IMAGES.electric },
      ],
      figures: [
        { image: DIAGRAM_IMAGES.wiring, caption: 'Schéma de câblage électrique complet' },
        { image: DIAGRAM_IMAGES.loadTable, caption: 'Bilan de charge et calcul de courant' },
      ],
    },
    methodology: {
      label: 'Méthodologie',
      heading: 'Un chemin clair, des besoins du propriétaire à un système réalisable.',
      steps: [
        { number: '01', title: 'Besoins Opérationnels' },
        { number: '02', title: 'Architecture Énergétique' },
        { number: '03', title: 'Distribution & Contrôles' },
        { number: '04', title: 'Intégration 3D' },
        { number: '05', title: 'Ingénierie Câblage' },
        { number: '06', title: 'Support Production' },
      ],
    },
    energy: {
      label: 'Expertise Clé',
      heading: "L'autonomie est pensée selon l'usage réel du bateau.",
      items: [
        { title: 'Bilan Énergétique', text: 'Basé sur les scénarios du client et du chantier' },
        { title: 'Architecture Batterie & Tension', text: 'Capacité, tension et technologie de stockage' },
        { title: 'Sources de Charge', text: 'Quai, générateur, alternateur et solaire' },
        { title: 'Charges Critiques', text: "Autonomie et vérification de la demande en puissance" },
      ],
      callout: {
        label: 'Exemple :',
        text: "Architecture énergétique 48 V conçue pour une autonomie nocturne au mouillage.",
      },
      photo: DIAGRAM_IMAGES.energyInstall,
    },
    solar: {
      label: 'Expertise Clé',
      heading: "Maximiser le rendement solaire grâce au bon panneau, MPPT et câblage.",
      items: [
        { title: 'Sélection & Positionnement', text: 'Emplacement physique et orientation des panneaux' },
        { title: 'Ombrage & Configuration des Strings', text: 'Étude pour un rendement optimal' },
        { title: 'Dimensionnement & Emplacement MPPT', text: 'Protection et schémas de câblage' },
      ],
      photo: DIAGRAM_IMAGES.solarCatamaran,
    },
    distribution: {
      label: 'Expertise Clé',
      heading: "Choisir le juste équilibre entre distribution éprouvée et contrôle intelligent.",
      items: [
        {
          title: 'Distribution Conventionnelle',
          points: ['Panneaux AC / DC', 'Protection thermique et magnétique', 'Robuste, lisible, facile à entretenir'],
          image: DIAGRAM_IMAGES.distributionPanel,
        },
        {
          title: 'EmpirBus / BoatSwitch',
          points: ['Contrôle via MFD et intégration bus CAN', 'Câblage réduit et commandes physiques', 'Interface de contrôle sur-mesure'],
          image: DIAGRAM_IMAGES.empirbusModule,
        },
      ],
    },
    smart: {
      label: 'Expérience Yacht Intelligent',
      heading: "Une interface de contrôle pensée autour des habitudes du propriétaire.",
      items: [
        { title: 'Scènes Lumineuses', text: 'Contrôle des zones intérieures et extérieures' },
        { title: 'Niveaux de Réservoirs & Retour', text: 'Surveillance du système et alertes' },
        { title: 'Commandes Mécaniques', text: 'Toit ouvrant, portes, plateforme et guindeau' },
        { title: 'Fonctionnement Personnalisé', text: "Simple, moderne et adapté au propriétaire" },
      ],
      photo: DIAGRAM_IMAGES.smartYachtUi,
    },
    engineering: {
      label: 'Intégration Ingénierie',
      heading: "Le système électrique est conçu pour s'intégrer au bateau avant le début de l'installation.",
      items: [
        { title: 'Cartographie 2D', text: 'Charges et sources d\'énergie' },
        { title: 'Intégration Rhino & STEP', text: 'Chemins de câbles principaux et solutions de fixation' },
        { title: 'Cheminement des Câbles', text: 'Tubes aluminium soudés ou conduits composites laminés' },
        { title: "Zones d'Installation", text: 'Supports d\'équipement et zones d\'accès sécurisées' },
      ],
      photo: DIAGRAM_IMAGES.boatMapping,
    },
    production: {
      label: 'Livrables de Production',
      heading: 'Des documents que les électriciens peuvent construire directement.',
      lead: 'Chaque connexion, dispositif de protection et référence de câble est défini avant le début des travaux.',
      items: [
        { title: 'Busbar DC', text: 'Alimentations détaillées, fusibles, connexions et contrôle de chute de tension' },
        { title: 'Nomenclature des Câbles', text: 'Section, couleur, référence et quantité à commander' },
        { title: 'Schémas Multi-Fils', text: 'Instructions de câblage point à point pour l\'installation' },
        { title: 'Dossier de Harnais', text: 'Plans de production, étiquettes et méthodes pour bateaux de série' },
      ],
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
    hero: {
      brand: 'Navelectron',
      titleLine1: 'Marine Electrical',
      titleLine2: '& Electronic Solutions',
      name: 'Yassine Ben Omrane',
      role: 'Naval Electrical & Electronics Engineer',
      scrollHint: 'Discover',
    },
    foundation: {
      label: 'Brand Foundation',
      heading: 'One partner for the complete electrical architecture.',
      lead: 'Designed to reassure yacht owners, shipyards and project managers from the first discussion.',
      pillars: [
        { title: 'Energy & Storage', text: 'Energy, power and storage design' },
        { title: 'Marine Electronics', text: 'Marine electronics and smart control' },
        { title: '3D Integration', text: '3D integration, cabling and production documentation' },
      ],
      figure: {
        image: DIAGRAM_IMAGES.busbar,
        caption: 'Example — Low-voltage distribution architecture',
      },
    },
    about: {
      label: 'About',
      heading: 'Electrical engineering that begins with real operating scenarios.',
      lead: 'We design complete electrical and electronics systems for motor yachts, sailing catamarans and electric vessels — from energy requirements to installation-ready documentation.',
      vessels: [
        { title: 'Motor Yachts', image: VESSEL_IMAGES.motor },
        { title: 'Sailing Yachts', image: VESSEL_IMAGES.sailing },
        { title: 'Electric Yachts', image: VESSEL_IMAGES.electric },
      ],
      figures: [
        { image: DIAGRAM_IMAGES.wiring, caption: 'Complete electrical wiring diagram' },
        { image: DIAGRAM_IMAGES.loadTable, caption: 'Load balance and current calculation' },
      ],
    },
    methodology: {
      label: 'Methodology',
      heading: 'A clear path from owner requirements to a buildable system.',
      steps: [
        { number: '01', title: 'Operational Needs' },
        { number: '02', title: 'Energy Architecture' },
        { number: '03', title: 'Distribution & Controls' },
        { number: '04', title: '3D Integration' },
        { number: '05', title: 'Cable Engineering' },
        { number: '06', title: 'Production Support' },
      ],
    },
    energy: {
      label: 'Core Expertise',
      heading: 'Autonomy is designed around how the boat will actually be used.',
      items: [
        { title: 'Energy Balance', text: 'Based on client and shipyard scenarios' },
        { title: 'Battery & Voltage Architecture', text: 'Capacity, voltage and storage technology' },
        { title: 'Charging Sources', text: 'Shore, generator, alternator and solar' },
        { title: 'Critical Loads', text: 'Autonomy and power-demand verification' },
      ],
      callout: {
        label: 'Example:',
        text: '48 V energy architecture designed for overnight autonomy at anchor.',
      },
      photo: DIAGRAM_IMAGES.energyInstall,
    },
    solar: {
      label: 'Core Expertise',
      heading: 'Maximising solar yield through the right panel, MPPT and wiring strategy.',
      items: [
        { title: 'Panel Selection & Positioning', text: 'Physical placement and orientation' },
        { title: 'Shading & String Configuration', text: 'Study for optimal output' },
        { title: 'MPPT Sizing & Location', text: 'Protection and wiring diagrams' },
      ],
      photo: DIAGRAM_IMAGES.solarCatamaran,
    },
    distribution: {
      label: 'Core Expertise',
      heading: 'Choose the right balance between proven distribution and intelligent control.',
      items: [
        {
          title: 'Conventional Distribution',
          points: ['AC / DC panels', 'Thermal and magnetic protection', 'Robust, readable, maintainable'],
          image: DIAGRAM_IMAGES.distributionPanel,
        },
        {
          title: 'EmpirBus / BoatSwitch',
          points: ['MFD-based control and CAN bus integration', 'Reduced cable runs and physical controls', 'Custom yacht-control interface'],
          image: DIAGRAM_IMAGES.empirbusModule,
        },
      ],
    },
    smart: {
      label: 'Smart Yacht Experience',
      heading: "A control interface designed around the owner's habits.",
      items: [
        { title: 'Lighting Scenes', text: 'Interior and exterior zone control' },
        { title: 'Tank Levels & Feedback', text: 'System monitoring and alerts' },
        { title: 'Mechanical Controls', text: 'Sunroof, doors, platform and windlass' },
        { title: 'Personalised Operation', text: 'Simple, modern and tailored to the owner' },
      ],
      photo: DIAGRAM_IMAGES.smartYachtUi,
    },
    engineering: {
      label: 'Engineering Integration',
      heading: 'The electrical system is engineered to fit the boat before installation begins.',
      items: [
        { title: '2D Mapping', text: 'Loads and energy sources' },
        { title: 'Rhino & STEP Integration', text: 'Main cable paths and fixing solutions' },
        { title: 'Cable Routing', text: 'Aluminium welded tubes or composite laminated conduits' },
        { title: 'Installation Zones', text: 'Equipment supports and safe access areas' },
      ],
      photo: DIAGRAM_IMAGES.boatMapping,
    },
    production: {
      label: 'Production Outputs',
      heading: 'Documents that electricians can build from.',
      lead: 'Every connection, protection device and cable reference is defined before work starts.',
      items: [
        { title: 'DC Busbar', text: 'Detailed feeds, fuses, connections and voltage-drop control' },
        { title: 'Cable Schedule', text: 'Section, colour, reference and procurement quantity' },
        { title: 'Multi-Wire Schematics', text: 'Point-to-point wiring instructions for installation' },
        { title: 'Harness Package', text: 'Production layouts, labels and build methods for serial boats' },
      ],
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

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements AfterViewInit {
  lang: Lang = 'fr';
  switching = false;
  showBackToTop = false;
  readonly year = new Date().getFullYear();

  readonly sparks: Spark[] = Array.from({ length: 20 }, () => ({
    left: Math.random() * 100,
    delay: Math.random() * 14,
    duration: 9 + Math.random() * 9,
    size: 1 + Math.random() * 2.4,
  }));

  constructor(@Inject(DOCUMENT) private readonly document: Document) {
    this.lang = this.loadLang();
    this.document.documentElement.lang = this.lang;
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

  ngAfterViewInit(): void {
    const win = this.document.defaultView;
    if (!win || typeof win.IntersectionObserver === 'undefined') {
      this.document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in-view'));
      return;
    }
    const observer = new win.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -60px 0px' }
    );
    this.document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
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
