import { Activity, BrainCircuit, CodeXml, Database, ShoppingBag, Users, Workflow } from 'lucide-react'

export const email = 'razafimandimby.fetraniaina@gmail.com'
export const github = 'https://github.com/fetraniaina-olivier'

export const projets = [
  {
    categorie: 'Data & IA',
    Icone: Activity,
    couleur: 'menthe',
    client: 'ITDC MADA',
    type: 'Projet de stage',
    annee: '2026',
    titre: 'Surveillance épidémiologique',
    texte: 'Un tableau de bord pour suivre l’évolution des épidémies à Madagascar et anticiper les cas grâce aux modèles ARIMA et XGBoost.',
    tags: ['Python', 'XGBoost', 'React', 'PostgreSQL'],
  },
  {
    categorie: 'Développement web',
    Icone: ShoppingBag,
    couleur: 'sable',
    client: 'L’Univers de Mme Nadia',
    type: 'Projet professionnel',
    annee: '2025–2026',
    titre: 'L’Univers de Mme Nadia',
    texte: 'Une boutique en ligne de matériel pédagogique, pensée pour faciliter les achats des enseignants et des parents.',
    tags: ['MySQL', 'Stripe', 'E-commerce', 'Hostinger'],
  },
  {
    categorie: 'Data & IA',
    Icone: BrainCircuit,
    couleur: 'lavande',
    client: 'CODEL Fianarantsoa',
    type: 'Projet de stage',
    annee: '2025',
    titre: 'Recommandation d’emploi',
    texte: 'Une plateforme qui rapproche les profils et les offres d’emploi avec le traitement du langage naturel et TF-IDF.',
    tags: ['TF-IDF', 'Node.js', 'React', 'MongoDB'],
  },
  {
    categorie: 'Développement web',
    Icone: Users,
    couleur: 'ciel',
    client: 'VOLAMAHASOA SA',
    type: 'Projet de stage',
    annee: '2024–2025',
    titre: 'Gestion du personnel',
    texte: 'Un logiciel de gestion du personnel développé pour VOLAMAHASOA SA Fianarantsoa.',
    tags: ['Laravel', 'PHP', 'MySQL'],
  },
  {
    categorie: 'Automatisation',
    Icone: Workflow,
    couleur: 'menthe',
    client: 'Projet personnel',
    type: 'En conception',
    annee: '2026',
    titre: 'JobRadar IA',
    texte: 'Veille de missions freelance et candidature assistée par intelligence artificielle.',
    tags: ['n8n', 'LLM', 'RGPD'],
  },
]

export const outils = [
  {
    Icone: BrainCircuit,
    titre: 'Data & Intelligence artificielle',
    liste: ['Machine Learning', 'NLP', 'TF-IDF', 'XGBoost', 'ARIMA', 'Scikit-learn', 'Pandas', 'NumPy'],
  },
  {
    Icone: CodeXml,
    titre: 'Développement',
    liste: ['Python', 'FastAPI', 'Flask', 'React', 'Node.js', 'PHP', 'Laravel', 'C'],
  },
  {
    Icone: Database,
    titre: 'Données & Outils',
    liste: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'Git / GitHub', 'Docker&Docker compose', 'jenkins', 'BI', 'KNIME', 'n8n', 'Figma', 'Canva', 'Agile'],
  },
]

// [date, poste, lieu, badge, description]
export const experiences = [
  ['Juin — Oct. 2026', 'Data Scientist & Développeur IA', 'ITDC MADA', 'Stage', 'Surveillance épidémiologique, prédiction des cas et seuils d’alerte.'],
  ['Nov. 2025 — Mars 2026', 'Développeur Full Stack', 'L’Univers de Mme Nadia', 'À distance', 'Boutique en ligne de matériel pédagogique et parcours d’achat complet.'],
  ['Sept. — Déc. 2025', 'Développeur IA', 'CODEL Fianarantsoa', 'Stage', 'Recommandation d’emploi avec NLP et TF-IDF.'],
  ['Juin 2025', 'Data Scientist', 'IDEA Academy', 'Évaluation', 'Collecte par scraping, nettoyage et analyse de données avec KNIME.'],
  ['Nov. 2024 — Févr. 2025', 'Développeur Web', 'VOLAMAHASOA SA Fianarantsoa', 'Stage', 'Logiciel de gestion du personnel avec Laravel et MySQL.'],
]

// [date, diplôme, établissement]
export const formations = [
  ['2026', 'Master 2 · Gouvernance et Ingénierie des Données', 'ENI Fianarantsoa'],
  ['2025', 'Master 1 · Gouvernance et Ingénierie des Données', 'ENI Fianarantsoa'],
  ['2023 — 2024', 'Master 1 · Mathématique économie', 'Faculté des sciences, Fianarantsoa · Validé'],
  ['2019 — 2023', 'Licence · Mathématique économie', 'Faculté des sciences, Fianarantsoa'],
  ['2018', 'Baccalauréat · Série A', 'Lycée Tanambe', 'Amparafaravola'],
]