// ============================================================
//  TOUT LE CONTENU DU PORTFOLIO EST ICI.
//  Modifie ce fichier pour mettre à jour ton site (FR + EN).
// ============================================================

export const profile = {
  name: 'Jason Cridland',
  email: 'jason.cridland@icloud.com',
  linkedin: 'https://www.linkedin.com/in/jason-cridland',
  github: 'https://github.com/JasonosaJason', // TODO : remplace par ton pseudo GitHub
  cv: { fr: 'CV_Jason_Cridland.pdf', en: 'CV_Jason_Cridland.pdf' }, // place le PDF dans /public
}

export const content = {
  fr: {
    nav: { about: 'Profil', experience: 'Expérience', projects: 'Projets', skills: 'Compétences', education: 'Formation', contact: 'Contact' },
    hero: {
      greeting: 'Bonjour, je suis',
      title: 'Ingénieur IA / Software Engineer',
      subtitle: 'IA générative · LLM · RAG · NLP',
      location: 'Paris, France',
      ctaContact: 'Me contacter',
      ctaCv: 'Télécharger mon CV',
      available: 'Disponible — à la recherche d’un poste',
    },
    about: {
      title: 'Profil',
      text: [
        'Ingénieur diplômé de l’ESIEA (spécialisation intelligence artificielle) et titulaire d’un MSc AI for Business Transformation (SKEMA Business School).',
        'Je conçois des agents IA, des architectures RAG et des pipelines NLP en Python, de l’expérimentation jusqu’au déploiement auprès des équipes métiers. Mon objectif : livrer des solutions d’IA générative qui apportent une vraie valeur métier.',
      ],
      stats: [
        { value: '2e', label: 'place — Hackathon Google GenAI' },
        { value: '2', label: 'expériences en IA appliquée' },
        { value: 'Bac+5', label: 'Ingénieur + MSc IA' },
      ],
    },
    experience: {
      title: 'Expérience professionnelle',
      items: [
        {
          role: 'Concepteur d’agents IA',
          company: 'LISI Group (Link Solutions for Industry)',
          place: 'Paris',
          period: 'Mai 2025 – Nov. 2025',
          points: [
            'Solution d’automatisation IT en Python connectant les API REST de GLPI et de Dust pour préqualifier les tickets de support et y répondre automatiquement.',
            'Agent d’assistance technique augmenté par RAG, alimenté par l’historique des tickets IT et de leurs résolutions.',
            'Conception, prompt engineering et intégration d’une flotte d’agents conversationnels LLM sur mesure pour plusieurs directions métiers.',
            'Benchmark et sélection de modèles de fondation (GPT, Gemini, Claude, Mistral) selon la performance et les besoins métiers.',
            'Ateliers Agile avec les équipes métiers pour améliorer en continu la précision des agents.',
          ],
          tags: ['Python', 'API REST', 'Dust', 'GLPI', 'RAG', 'LLM', 'Prompt engineering'],
        },
        {
          role: 'Développeur de modèles IA',
          company: 'Intuitem — CISO Assistant (GRC open source)',
          place: 'Vélizy-Villacoublay',
          period: 'Mai 2024 – Août 2024',
          points: [
            'Moteur NLP d’analyse sémantique intégré au produit CISO Assistant pour automatiser le mapping entre référentiels de cybersécurité.',
            'Pipelines NLP avec Sentence Transformers et similarité cosinus sur de grands volumes de textes techniques.',
            'Benchmarks et optimisation de LLM (Llama 3) par prompt engineering pour améliorer la précision des comparaisons.',
            'Validation des prédictions face au référentiel NIST, avec visualisations de données (Matplotlib).',
          ],
          tags: ['Python', 'Sentence Transformers', 'Llama 3', 'TensorFlow', 'Matplotlib'],
        },
      ],
    },
    projects: {
      title: 'Projets',
      subtitle: 'Une sélection de réalisations, en entreprise et en dehors.',
      items: [
        {
          name: 'Agent IA de support IT (RAG)',
          context: 'LISI Group',
          description: 'Préqualification et réponse automatique aux tickets IT grâce à un agent RAG s’appuyant sur l’historique des résolutions, connecté à GLPI et Dust.',
          tags: ['RAG', 'LLM', 'Python', 'API REST'],
        },
        {
          name: 'Mapping sémantique de référentiels cyber',
          context: 'Intuitem — CISO Assistant',
          description: 'Moteur NLP qui rapproche automatiquement les exigences de différents référentiels de sécurité (NIST, ISO…) par similarité d’embeddings.',
          tags: ['NLP', 'Embeddings', 'Sentence Transformers'],
          link: 'https://github.com/intuitem/ciso-assistant-community',
        },
        {
          name: 'Jeu éducatif propulsé par l’IA générative',
          context: 'Hackathon Google GenAI — 2e place 🏆',
          description: 'Jeu vidéo qui personnalise l’apprentissage des mathématiques grâce à l’IA générative, déployé sur Google Cloud (Vertex AI).',
          tags: ['GenAI', 'Vertex AI', 'GCP'],
        },
        {
          name: 'Billetterie de matchs de football',
          context: 'Projet ESIEA',
          description: 'Conception et gestion d’une base de données NoSQL MongoDB pour une billetterie en ligne.',
          tags: ['MongoDB', 'NoSQL'],
        },
      ],
      viewProject: 'Voir le projet',
    },
    skills: {
      title: 'Compétences',
      groups: [
        { name: 'Langages', items: ['Python', 'SQL', 'R', 'C', 'C++'] },
        { name: 'IA générative & LLM', items: ['GPT', 'Gemini', 'Claude', 'Mistral', 'Llama 3', 'RAG', 'Agents IA', 'Prompt engineering', 'Fine-tuning', 'Transformers'] },
        { name: 'NLP', items: ['Sentence Transformers', 'Embeddings', 'Similarité sémantique'] },
        { name: 'Machine Learning & Data', items: ['Scikit-learn', 'TensorFlow', 'Keras', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'] },
        { name: 'Cloud & MLOps', items: ['GCP', 'Vertex AI', 'Docker', 'Git', 'API REST', 'MongoDB'] },
        { name: 'Outils & Méthodes', items: ['Dust', 'GLPI', 'Jira', 'Trello', 'Agile', 'Scrum'] },
      ],
    },
    education: {
      title: 'Formation & distinctions',
      items: [
        { degree: 'Diplôme d’ingénieur du numérique — spécialisation IA', school: 'ESIEA, Paris', period: '2020 – 2025' },
        { degree: 'MSc Artificial Intelligence for Business Transformation', school: 'SKEMA Business School, Suresnes', period: '2024 – 2025' },
      ],
      awards: [
        '🏆 Hackathon Google GenAI — 2e place',
        '📜 Certification freeCodeCamp — Machine Learning & Data Analysis in Python',
      ],
    },
    contact: {
      title: 'Travaillons ensemble',
      text: 'Je recherche un poste d’Ingénieur IA / Software Engineer. Un projet, une opportunité, une question ? Écris-moi.',
      email: 'M’envoyer un e-mail',
    },
    footer: 'Conçu et développé par Jason Cridland',
  },

  en: {
    nav: { about: 'About', experience: 'Experience', projects: 'Projects', skills: 'Skills', education: 'Education', contact: 'Contact' },
    hero: {
      greeting: 'Hi, I’m',
      title: 'AI Engineer / Software Engineer',
      subtitle: 'Generative AI · LLM · RAG · NLP',
      location: 'Paris, France',
      ctaContact: 'Get in touch',
      ctaCv: 'Download my resume',
      available: 'Available — open to new roles',
    },
    about: {
      title: 'About',
      text: [
        'Engineering graduate from ESIEA (artificial intelligence major) and MSc in AI for Business Transformation (SKEMA Business School).',
        'I build AI agents, RAG architectures and NLP pipelines in Python, from experimentation to deployment with business teams. My goal: shipping generative AI solutions that deliver real business value.',
      ],
      stats: [
        { value: '2nd', label: 'place — Google GenAI Hackathon' },
        { value: '2', label: 'applied AI roles' },
        { value: 'MSc', label: 'Engineering degree + MSc AI' },
      ],
    },
    experience: {
      title: 'Experience',
      items: [
        {
          role: 'AI Agent Designer',
          company: 'LISI Group (Link Solutions for Industry)',
          place: 'Paris',
          period: 'May 2025 – Nov 2025',
          points: [
            'Built a Python IT automation solution connecting the GLPI and Dust REST APIs to pre-qualify and automatically answer support tickets.',
            'Designed a RAG-augmented technical support agent powered by historical IT tickets and their resolutions.',
            'Designed, prompt-engineered and integrated a fleet of custom LLM conversational agents for several business units.',
            'Benchmarked and selected foundation models (GPT, Gemini, Claude, Mistral) based on performance and business needs.',
            'Ran Agile workshops with business teams to continuously improve agent accuracy.',
          ],
          tags: ['Python', 'REST API', 'Dust', 'GLPI', 'RAG', 'LLM', 'Prompt engineering'],
        },
        {
          role: 'AI Model Developer',
          company: 'Intuitem — CISO Assistant (open-source GRC)',
          place: 'Vélizy-Villacoublay',
          period: 'May 2024 – Aug 2024',
          points: [
            'Built a semantic NLP engine integrated into CISO Assistant to automate mapping between cybersecurity frameworks.',
            'Implemented NLP pipelines with Sentence Transformers and cosine similarity over large volumes of technical text.',
            'Benchmarked and optimized LLMs (Llama 3) through prompt engineering to improve comparison accuracy.',
            'Validated predictions against the NIST framework, with data visualizations (Matplotlib).',
          ],
          tags: ['Python', 'Sentence Transformers', 'Llama 3', 'TensorFlow', 'Matplotlib'],
        },
      ],
    },
    projects: {
      title: 'Projects',
      subtitle: 'A selection of work, at companies and beyond.',
      items: [
        {
          name: 'IT Support AI Agent (RAG)',
          context: 'LISI Group',
          description: 'Automatic pre-qualification and answering of IT tickets with a RAG agent built on past resolutions, connected to GLPI and Dust.',
          tags: ['RAG', 'LLM', 'Python', 'REST API'],
        },
        {
          name: 'Semantic mapping of cyber frameworks',
          context: 'Intuitem — CISO Assistant',
          description: 'NLP engine that automatically matches requirements across security frameworks (NIST, ISO…) using embedding similarity.',
          tags: ['NLP', 'Embeddings', 'Sentence Transformers'],
          link: 'https://github.com/intuitem/ciso-assistant-community',
        },
        {
          name: 'Generative-AI educational game',
          context: 'Google GenAI Hackathon — 2nd place 🏆',
          description: 'Video game that personalizes math learning with generative AI, deployed on Google Cloud (Vertex AI).',
          tags: ['GenAI', 'Vertex AI', 'GCP'],
        },
        {
          name: 'Football match ticketing',
          context: 'ESIEA project',
          description: 'Designed and managed a MongoDB NoSQL database for an online ticketing platform.',
          tags: ['MongoDB', 'NoSQL'],
        },
      ],
      viewProject: 'View project',
    },
    skills: {
      title: 'Skills',
      groups: [
        { name: 'Languages', items: ['Python', 'SQL', 'R', 'C', 'C++'] },
        { name: 'Generative AI & LLM', items: ['GPT', 'Gemini', 'Claude', 'Mistral', 'Llama 3', 'RAG', 'AI agents', 'Prompt engineering', 'Fine-tuning', 'Transformers'] },
        { name: 'NLP', items: ['Sentence Transformers', 'Embeddings', 'Semantic similarity'] },
        { name: 'Machine Learning & Data', items: ['Scikit-learn', 'TensorFlow', 'Keras', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'] },
        { name: 'Cloud & MLOps', items: ['GCP', 'Vertex AI', 'Docker', 'Git', 'REST API', 'MongoDB'] },
        { name: 'Tools & Methods', items: ['Dust', 'GLPI', 'Jira', 'Trello', 'Agile', 'Scrum'] },
      ],
    },
    education: {
      title: 'Education & awards',
      items: [
        { degree: 'Master of Engineering in Computer Science — AI major', school: 'ESIEA, Paris', period: '2020 – 2025' },
        { degree: 'MSc Artificial Intelligence for Business Transformation', school: 'SKEMA Business School, Suresnes', period: '2024 – 2025' },
      ],
      awards: [
        '🏆 Google GenAI Hackathon — 2nd place',
        '📜 freeCodeCamp certification — Machine Learning & Data Analysis in Python',
      ],
    },
    contact: {
      title: 'Let’s work together',
      text: 'I’m looking for an AI Engineer / Software Engineer role. A project, an opportunity, a question? Drop me a line.',
      email: 'Send me an email',
    },
    footer: 'Designed & built by Jason Cridland',
  },
}
