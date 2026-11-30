/* =============================================
   PORTFOLIO - Nathan Schneider Fetique
   Vanilla JS - i18n, navbar, scroll animations
   ============================================= */

/* ===== TRANSLATIONS ===== */
const translations = {
  fr: {
    'nav.home':      'Accueil',
    'nav.path':      'Parcours',
    'nav.projects':  'Projets',
    'nav.skills':    'Compétences',
    'nav.tools':     'Outils',
    'nav.contact':   'Contact',

    'hero.greeting': 'Bonjour, je suis',
    'hero.title':    'Étudiant BUT Réseaux & Télécommunications',
    'hero.school':   'IUT de Colmar - 2e année',
    'skip.link':     'Aller au contenu',
    'popup.tag':     'SAÉ 3.02',
    'popup.text':    'Fiche compétences du projet Les_Nameks',
    'popup.cta':     'Ouvrir →',
    'popup.close':   'Masquer ce raccourci',
    'popup.aria':    'Accès rapide à la fiche SAÉ 3.02',
    'filter.reset':  'Afficher tous les projets',
    'filter.label':  'Projets liés à la compétence',
    'hero.tagline':  'Je suis passionné par les réseaux et les systèmes embarqués. J\'aime comprendre comment les choses fonctionnent et les configurer moi-même.',
    'hero.evolution': 'Je compl\u00e8te ce portfolio tout au long du BUT. Chaque nouveau projet y trouve sa place, avec les preuves qui vont avec.',
    'hero.cta.projects': 'Voir mes projets',
    'hero.cta.contact':  'Me contacter',
    'hero.badge':    'BUT R&T 2025-2028',

    'path.tag': 'Formation',
    'path.title': 'Parcours',
    'path.subtitle': 'Mon parcours scolaire récent, du lycée vers le BUT Réseaux & Télécommunications.',
    'path.summary.label': 'Aujourd\'hui',
    'path.summary.title': 'BUT R&T à l\'IUT de Colmar',
    'path.summary.text': 'Je construis progressivement mes compétences en réseau, systèmes, télécommunications et développement d\'outils techniques.',
    'path.but.status': 'En cours',
    'path.but.title': 'BUT Réseaux & Télécommunications',
    'path.but.place': 'IUT de Colmar',
    'path.but.text': 'Formation orientée administration réseau, systèmes, télécommunications, cybersécurité et développement d\'outils pour les environnements R&T.',
    'path.bac.status': 'Diplôme obtenu',
    'path.bac.title': 'Baccalauréat général',
    'path.bac.place': 'Lycée général et technologique Marcel Rudloff, Strasbourg',
    'path.bac.text': 'Spécialités Numérique et Sciences Informatiques et Mathématiques, qui m\'ont donné une base solide pour poursuivre vers les réseaux et l\'informatique.',

    'projects.tag':      'Portfolio',
    'projects.title':    'Projets',
    'projects.subtitle': 'Projets réalisés en formation',

    'semester.s1': 'Semestre 1',
    'semester.s2': 'Semestre 2',
    'semester.final': 'Projet final',
    'semester.toggle.hide': 'Masquer les projets',
    'semester.toggle.show': 'Afficher les projets',

    'card.status.completed': 'Complété',
    'card.status.highlight': 'Projet phare',
    'card.status.soon': 'Bientôt disponible',
    'card.tag.network':      'Réseau',
    'card.tag.system':       'Système',

    'sae101.title': 'Sensibilisation à l\'hygiène informatique et à la cybersécurité',
    'sae101.desc':  'On a fait une présentation orale sur le cheval de Troie en groupe. On a préparé une vidéo et un PowerPoint pour expliquer comment ça marche et comment s\'en protéger.',

    'sae104.title': 'Se présenter sur internet',
    'sae104.desc':  'Création d\'un CV en ligne multi-pages en HTML/CSS. Navigation inter-pages, section compétences en Flexbox et mise en page responsive.',
    'sae104.reflect': '💡 C\'est le projet qui m\'a vraiment mis le pied à l\'étrier en HTML/CSS. Partir d\'une page blanche et arriver à un vrai site c\'était satisfaisant.',

    'sae105.title': 'Traiter des données',
    'sae105.desc':  'Outil Python/PowerShell pour localiser et supprimer les gros fichiers d\'un disque. Interface graphique PyQt5 avec visualisation en camembert et cases à cocher.',
    'sae105.reflect': '💡 C\'est là que j\'ai vraiment appris à faire communiquer plusieurs scripts ensemble. Orchestrer Python depuis PowerShell via JSON c\'était une approche que je ne connaissais pas du tout.',

    'sae102.title': 'S\'initier aux réseaux informatiques',
    'sae102.desc':  'Simulation de l\'infrastructure réseau d\'une succursale d\'entreprise sous EVE-NG. J\'ai configuré 4 VLANs, calculé un plan d\'adressage VLSM, mis en place le routage inter-VLAN et déployé un serveur DHCP Linux.',

    'sae103.title': 'Découvrir un dispositif de transmission',
    'sae103.desc':  'Campagne de mesures WiFi menée sur plusieurs zones du campus, dont le bâtiment C et la bibliothèque universitaire, avec une comparaison des réseaux 802.11a en 5 GHz et 802.11g en 2.4 GHz.',

    'sae202.title': 'Web Radio ESP32',
    'sae202.desc':  'Conception progressive d\'une radio internet avec un ESP32 HUZZAH32 et un décodeur VS1053. Contrôle volume, tonalité et spatialisation, gestion WiFi via WiFiManager et pilotage à distance par MQTT depuis Android.',

    'sae203.title': 'Mettre en place une solution informatique pour l’entreprise',
    'sae203.desc':  'Application web Django de gestion de Drive avec catalogue produits, clients, commandes, base SQL, API d\'autocomplétion et déploiement sur environnement Linux.',

    'saegns3.title': 'Construire un réseau',
    'saegns3.desc':  'Déploiement complet d\'une infrastructure réseau sous GNS3 avec 3 VLANs, routage inter-VLAN, adressage VLSM, RIPv2, serveurs FTP et Web, sécurisation par ACL et port-security.',

    'project.final.tag': 'Projet 2.04',
    'project.final.title': 'Projet final',
    'project.final.desc': 'Bientôt disponible',
    'year.second': 'Deuxième année',
    'project.sae302.tag': 'SAÉ 3.02',
    'project.sae302.title': 'Développer des applications communicantes',
    'project.sae302.desc': 'Simulateur de trafic routier en Python/PyQt6, réalisé en binôme (Les_Nameks). Les véhicules suivent un itinéraire calculé par Dijkstra sur un graphe pondéré, avec feux et véhicules prioritaires. Les statistiques partent par TCP vers un serveur Debian qui les enregistre dans MariaDB.',
    'project.sae302.reflect': '💡 J\'ai codé la classe Graphes, l\'algorithme de Dijkstra, les véhicules et la partie client/serveur. La fiche montre, compétence par compétence, ce que j\'ai fait, ce que l\'IA a fait et mes preuves.',
    'project.sae302.status': 'Rendu le 15/11/2026',


    'sae101.reflect':  '💡 J\'ai vraiment découvert comment les malwares fonctionnent et j\'ai appris à expliquer des trucs techniques de façon simple pour que tout le monde comprenne.',
    'sae102.reflect':  '💡 C\'est ce projet qui m\'a vraiment appris à concevoir un réseau de zéro. Le VLSM c\'était casse-tête au départ mais une fois que j\'ai compris la logique c\'était presque fun.',
    'sae103.reflect':  '💡 Ce projet m\'a appris à analyser concrètement une couverture WiFi et à relier les mesures terrain avec la position des points d\'accès, la fréquence utilisée et l\'architecture du bâtiment.',
    'sae202.reflect':  '💡 Ce projet était surtout très technique. Lire les datasheets du VS1053 pour implémenter la spatialisation à la main et faire communiquer un téléphone Android avec l\'ESP32 via MQTT c\'était une vraie satisfaction.',
    'sae203.reflect':  '💡 C\'est mon projet phare parce qu\'il relie développement web, base de données, UX, tests, déploiement Linux et travail collaboratif dans une vraie application métier.',
    'saegns3.reflect': '💡 C\'est le projet où j\'ai tout mis ensemble en même temps, avec les VLANs, le routage, les services réseau et la sécurité. Voir la topologie complète fonctionner dans GNS3 c\'était vraiment gratifiant.',

    'skill.proof.network':     'Preuve apportée par les projets 1.02, 1.03 et l\'infrastructure GNS3',
    'skill.proof.systems':     'Preuve apportée par le projet 1.01 et le laboratoire Samba',
    'skill.proof.programming': 'Preuve apportée par le projet 2.02 Web Radio ESP32 et le projet 2.03',
    'skill.proof.tools':       'Preuve apportée par l\'infrastructure GNS3, le projet 2.02 et le projet 2.03',

    'skills.tag':      'Expertise',
    'skills.title':    'Compétences',
    'skills.subtitle': 'Compétences du tronc commun : niveau 1 en BUT 1, niveau 2 en cours en BUT 2 (SAÉ 3.02)',
    'skills.coef.note': 'Les coefficients affichés correspondent à cette année de formation et peuvent changer d\'une année à l\'autre.',
    'skills.detail.btn': 'Détail compétence',
    'skills.projects.btn': 'Voir les projets associés',
    'skills.semester1': 'Semestre 1',
    'skills.semester2': 'Semestre 2',

    'skills.ue21':     'C1 - Administrer',
    'skills.ue21.sub': 'Administrer les réseaux et l\'Internet',
    'skills.ue21.ac1': 'Configurer les fonctions de base d\'un réseau local.',
    'skills.ue21.ac2': 'Comprendre les systèmes numériques, le codage de l\'information et les bases d\'Internet.',
    'skills.ue21.ac3': 'Identifier les dysfonctionnements d\'un réseau local et savoir les signaler.',
    'skills.ue21.projects': 'Projets associés à cette compétence 1.01, 1.02, 2.01 et 3.02',
    'skills.ue22':     'C2 - Connecter',
    'skills.ue22.sub': 'Connecter les entreprises et les usagers',
    'skills.ue22.ac1': 'Mesurer, analyser et commenter des signaux.',
    'skills.ue22.ac2': 'Caractériser des systèmes de transmission élémentaires.',
    'skills.ue22.ac3': 'Adapter son discours à un interlocuteur technique ou non technique.',
    'skills.ue22.projects': 'Projets associés à cette compétence 1.03, 2.02 et 3.02',
    'skills.ue23':     'C3 - Programmer',
    'skills.ue23.sub': 'Créer des outils et applications pour les R&T',
    'skills.ue23.ac1': 'Lire, exécuter, corriger et modifier un programme.',
    'skills.ue23.ac2': 'Connaître l\'architecture et les technologies d\'un site Web.',
    'skills.ue23.ac3': 'Choisir des mécanismes de gestion de données adaptés.',
    'skills.ue23.projects': 'Projets associés à cette compétence 1.04, 1.05, 2.03 et 3.02',

    'skill.proof.ue21': 'Niveau BUT 1 pour assister l\'administrateur réseau',
    'skill.proof.ue22': 'Niveau BUT 1 pour découvrir les transmissions et la ToIP',
    'skill.proof.ue23': 'Niveau BUT 1 pour s\'intégrer dans un service informatique',

    'tools.tag': 'Stack technique',
    'tools.title': 'Outils & environnements',
    'tools.subtitle': 'Les logiciels, plateformes et environnements que j\'utilise dans mes projets et en formation.',
    'tools.group.languages': 'Langages & développement',
    'tools.group.environments': 'Outils & environnements',
    'tools.network.title': 'Réseau & simulation',
    'tools.network.text': 'Conception, configuration et analyse de topologies réseau.',
    'tools.system.title': 'Systèmes & services',
    'tools.system.text': 'Administration de base, services réseau et environnement Linux.',
    'tools.dev.title': 'Développement',
    'tools.dev.text': 'Création de scripts, sites web et applications simples.',
    'tools.iot.title': 'Embarqué & IoT',
    'tools.iot.text': 'Découverte des microcontrôleurs, capteurs et communications MQTT.',

    'level.good':         'Bon',
    'level.intermediate': 'Intermédiaire',

    'modal.btn.detail':    'Détails →',
    'modal.label.context': 'Contexte',
    'modal.label.tasks':   'Mes tâches personnelles',
    'modal.label.learned': 'Ce que j\'ai appris',
    'modal.label.english': 'Résumé anglais',
    'modal.label.tech':    'Technologies',
    'modal.label.proof':   'Preuves & Documents',
    'modal.label.competences': 'Compétences attestées',
    'modal.skill.label.context': 'Niveau',
    'modal.skill.label.learned': 'Acquis ciblés',
    'modal.skill.label.tech': 'Domaines',
    'modal.skill.label.proof': 'Détail par semestre',

    'project.evidence.title': 'Compétences attestées',
    'evidence.sae101.c1': 'Compréhension des risques cyber, identification des comportements à risque et vulgarisation de mesures de protection.',
    'evidence.sae102.c1': 'Configuration de VLAN, adressage VLSM, routage inter-VLAN, DHCP Linux et analyse Wireshark.',
    'evidence.sae103.c2': 'Mesures WiFi terrain, comparaison 2.4 GHz / 5 GHz et analyse de couverture radio.',
    'evidence.sae104.c3': 'Création d\'un site HTML/CSS multi-pages, structuré, responsive et maintenable.',
    'evidence.sae105.c3': 'Développement d\'un outil Python/PowerShell avec échange JSON, interface PyQt5 et traitement de fichiers.',
    'evidence.saegns3.c1': 'Construction d\'une infrastructure complète avec VLAN, routage, services réseau, ACL et port-security.',
    'evidence.sae202.c2': 'Caractérisation d\'un système communicant avec ESP32, flux audio, WiFi, registres du VS1053 et pilotage MQTT.',
    'evidence.sae203.c3': 'Modélisation SQL, développement Django, débogage Python, API et tests dans une application métier.',
    'evidence.sae302.c1': 'AC21.06 : j\'ai créé et géré le dépôt Git du binôme, puis intégré le travail de mon binôme.',
    'evidence.sae302.c2': 'AC22.05 : nous avons comparé le résultat au cahier des charges MoSCoW et analysé les écarts.',
    'evidence.sae302.c3': 'AC23.02 à AC23.05 : application PyQt6 tirée du cahier des charges. J\'ai programmé le client/serveur TCP, l\'installation de MariaDB et l\'accès aux données.',

    'contact.tag':    'Restons en contact',
    'contact.title':  'Me contacter',
    'contact.subtitle': 'Ouvert aux opportunités de stage et aux collaborations',
    'contact.linkedin.handle': 'Nathan Schneider Fetique',
    'contact.github.handle':   '@QuantumCommit7',
    'contact.note':   'N\'hésitez pas à me contacter si vous avez une opportunité de stage ou envie de collaborer sur un projet.',

    'footer.text': '© 2026 Nathan Schneider Fetique - BUT Réseaux & Télécommunications, IUT de Colmar',
  },

  en: {
    'nav.home':      'Home',
    'nav.path':      'Path',
    'nav.projects':  'Projects',
    'nav.skills':    'Skills',
    'nav.tools':     'Tools',
    'nav.contact':   'Contact',

    'hero.greeting': 'Hi, I\'m',
    'hero.title':    'Networks & Telecommunications Student',
    'hero.school':   'IUT de Colmar - 2nd year',
    'skip.link':     'Skip to content',
    'popup.tag':     'SAÉ 3.02',
    'popup.text':    'Skills sheet for the Les_Nameks project',
    'popup.cta':     'Open →',
    'popup.close':   'Hide this shortcut',
    'popup.aria':    'Quick access to the SAÉ 3.02 sheet',
    'filter.reset':  'Show all projects',
    'filter.label':  'Projects linked to skill',
    'hero.tagline':  'I\'m passionate about networking and embedded systems. I like to understand how things work and set them up myself.',
    'hero.evolution': 'I keep adding to this portfolio throughout my BUT. Each new project goes in, with the evidence to back it up.',
    'hero.cta.projects': 'View my projects',
    'hero.cta.contact':  'Get in touch',
    'hero.badge':    'BUT R&T 2025-2028',

    'path.tag': 'Education',
    'path.title': 'Path',
    'path.subtitle': 'My recent academic path, from high school to the Networks & Telecommunications BUT.',
    'path.summary.label': 'Today',
    'path.summary.title': 'Networks & Telecommunications BUT at the IUT of Colmar',
    'path.summary.text': 'I am progressively building skills in networking, systems, telecommunications and technical tool development.',
    'path.but.status': 'In progress',
    'path.but.title': 'Networks & Telecommunications BUT',
    'path.but.place': 'IUT of Colmar',
    'path.but.text': 'A program focused on network administration, systems, telecommunications, cybersecurity and tool development for Networks & Telecommunications environments.',
    'path.bac.status': 'Degree obtained',
    'path.bac.title': 'General Baccalaureate',
    'path.bac.place': 'Marcel Rudloff General and Technological High School, Strasbourg',
    'path.bac.text': 'Specializations in Computer Science and Mathematics, which gave me a solid base to continue toward networking and IT.',

    'projects.tag':      'Portfolio',
    'projects.title':    'Projects',
    'projects.subtitle': 'Projects completed during training',

    'semester.s1': 'Semester 1',
    'semester.s2': 'Semester 2',
    'semester.final': 'Final project',
    'semester.toggle.hide': 'Hide projects',
    'semester.toggle.show': 'Show projects',

    'card.status.completed': 'Completed',
    'card.status.highlight': 'Featured',
    'card.status.soon': 'Coming soon',
    'card.tag.network':      'Network',
    'card.tag.system':       'System',

    'sae101.title': 'IT Hygiene and Cybersecurity Awareness',
    'sae101.desc':  'We gave a group oral presentation on Trojan horses. We made a video and a PowerPoint to explain how they work and how to protect yourself.',

    'sae104.title': 'Presenting yourself online',
    'sae104.desc':  'Built a multi-page HTML/CSS website to showcase my CV online. Inter-page navigation, Flexbox skills section and responsive layout.',
    'sae104.reflect': '💡 This is the project that really got me started with HTML/CSS. Going from a blank page to an actual working website felt really satisfying.',

    'sae105.title': 'Data processing',
    'sae105.desc':  'Python/PowerShell tool to locate and delete large files on a disk. PyQt5 GUI with pie chart visualisation and per-file checkboxes.',
    'sae105.reflect': '💡 This is where I really learned to chain multiple scripts together. Having PowerShell orchestrate Python scripts via JSON was an approach I had never seen before.',

    'sae102.title': 'Introduction to Computer Networks',
    'sae102.desc':  'Simulated an enterprise branch network in EVE-NG. I configured 4 VLANs, calculated a VLSM addressing plan, set up inter-VLAN routing and deployed a Linux DHCP server.',

    'sae103.title': 'Discovering a transmission system',
    'sae103.desc':  'WiFi measurement campaign across several campus areas, including building C and the university library, with a comparison of 802.11a 5 GHz and 802.11g 2.4 GHz networks.',

    'sae202.title': 'ESP32 Web Radio',
    'sae202.desc':  'Progressive build of an internet radio with an ESP32 HUZZAH32 and VS1053 decoder. Volume, tone and spatialisation controls, WiFi management via WiFiManager and remote control over MQTT from Android.',

    'sae203.title': 'Deploy an IT solution for a company',
    'sae203.desc':  'Django web application for Drive management with product catalogue, customers, orders, SQL database, autocomplete API and deployment on a Linux environment.',

    'saegns3.title': 'Build a network',
    'saegns3.desc':  'Full enterprise network deployment in GNS3 with 3 VLANs, inter-VLAN routing, VLSM addressing, RIPv2, FTP and Web servers, ACL and port-security hardening.',

    'project.final.tag': 'Project 2.04',
    'project.final.title': 'Final project',
    'project.final.desc': 'Coming soon',
    'year.second': 'Second year',
    'project.sae302.tag': 'SAÉ 3.02',
    'project.sae302.title': 'Developing networked applications',
    'project.sae302.desc': 'A Python/PyQt6 road-traffic simulator built in a pair (Les_Nameks): weighted graph, Dijkstra routes, traffic lights and priority vehicles, with statistics sent over TCP to a Debian server that stores them in MariaDB.',
    'project.sae302.reflect': '💡 I wrote the Graphes class, the Dijkstra algorithm, the vehicles and the client/server part. The sheet details, skill by skill, what I did, what AI did, and the evidence.',
    'project.sae302.status': 'Submitted 15/11/2026',


    'sae101.reflect':  '💡 I really got to understand how malware works and learned to explain technical stuff in a simple way so anyone can get it.',
    'sae102.reflect':  '💡 This is the project that really taught me to design a network from scratch. VLSM was confusing at first but once the logic clicked it was actually pretty fun.',
    'sae103.reflect':  '💡 This project taught me how to analyse WiFi coverage in the field and connect measurements with access point placement, frequency bands and building layout.',
    'sae202.reflect':  '💡 This project was mainly very technical. Reading the VS1053 datasheet to implement spatialisation by hand and getting an Android phone talking to the ESP32 over MQTT was really satisfying.',
    'sae203.reflect':  '💡 This is my featured project because it connects web development, databases, UX, tests, Linux deployment and teamwork in a real business-style application.',
    'saegns3.reflect': '💡 This is the project where I put everything together at once, including VLANs, routing, network services and security. Getting the full topology working in GNS3 was really rewarding.',

    'skill.proof.network':     'Proven through Project 1.02, Project 1.03 and the GNS3 infrastructure',
    'skill.proof.systems':     'Proven through Project 1.01 and the Samba lab',
    'skill.proof.programming': 'Proven through Project 2.02 ESP32 Web Radio and Project 2.03',
    'skill.proof.tools':       'Proven through the GNS3 infrastructure, Project 2.02 and Project 2.03',

    'skills.tag':      'Expertise',
    'skills.title':    'Skills',
    'skills.subtitle': 'Core curriculum skills: level 1 in year 1, level 2 in progress in year 2 (SAÉ 3.02)',
    'skills.coef.note': 'The displayed coefficients correspond to this academic year and may change from one year to another.',
    'skills.detail.btn': 'Skill details',
    'skills.projects.btn': 'View related projects',
    'skills.semester1': 'Semester 1',
    'skills.semester2': 'Semester 2',

    'skills.ue21':     'C1 - Administer',
    'skills.ue21.sub': 'Administer networks and the Internet',
    'skills.ue21.ac1': 'Configure the basic functions of a local network.',
    'skills.ue21.ac2': 'Understand digital systems, information coding and the foundations of the Internet.',
    'skills.ue21.ac3': 'Identify local network malfunctions and know how to report them.',
    'skills.ue21.projects': 'Related projects 1.01, 1.02, 2.01 and 3.02',
    'skills.ue22':     'C2 - Connect',
    'skills.ue22.sub': 'Connect businesses and users',
    'skills.ue22.ac1': 'Measure, analyse and comment on signals.',
    'skills.ue22.ac2': 'Characterise elementary transmission systems.',
    'skills.ue22.ac3': 'Adapt my communication to technical and non-technical audiences.',
    'skills.ue22.projects': 'Related projects 1.03, 2.02 and 3.02',
    'skills.ue23':     'C3 - Program',
    'skills.ue23.sub': 'Create tools and applications for RT',
    'skills.ue23.ac1': 'Read, run, correct and modify a program.',
    'skills.ue23.ac2': 'Understand the architecture and technologies of a website.',
    'skills.ue23.ac3': 'Choose suitable data management mechanisms.',
    'skills.ue23.projects': 'Related projects 1.04, 1.05, 2.03 and 3.02',

    'skill.proof.ue21': 'BUT 1 level for assisting the network administrator',
    'skill.proof.ue22': 'BUT 1 level for discovering transmissions and ToIP',
    'skill.proof.ue23': 'BUT 1 level for joining an IT service environment',

    'tools.tag': 'Technical stack',
    'tools.title': 'Tools & environments',
    'tools.subtitle': 'The software, platforms and environments I use in my projects and training.',
    'tools.group.languages': 'Languages & development',
    'tools.group.environments': 'Tools & environments',
    'tools.network.title': 'Networking & simulation',
    'tools.network.text': 'Designing, configuring and analysing network topologies.',
    'tools.system.title': 'Systems & services',
    'tools.system.text': 'Basic administration, network services and Linux environments.',
    'tools.dev.title': 'Development',
    'tools.dev.text': 'Building scripts, websites and simple applications.',
    'tools.iot.title': 'Embedded & IoT',
    'tools.iot.text': 'Exploring microcontrollers, modules and MQTT communication.',

    'level.good':         'Good',
    'level.intermediate': 'Intermediate',

    'modal.btn.detail':    'Details →',
    'modal.label.context': 'Context',
    'modal.label.tasks':   'My personal tasks',
    'modal.label.learned': 'What I learned',
    'modal.label.english': 'English summary',
    'modal.label.tech':    'Technologies',
    'modal.label.proof':   'Proof & Documents',
    'modal.label.competences': 'Skills evidenced',
    'modal.skill.label.context': 'Level',
    'modal.skill.label.learned': 'Targeted outcomes',
    'modal.skill.label.tech': 'Areas',
    'modal.skill.label.proof': 'Details by semester',

    'project.evidence.title': 'Skills evidenced',
    'evidence.sae101.c1': 'Understanding cyber risks, identifying risky behaviour and explaining protection measures clearly.',
    'evidence.sae102.c1': 'Configuring VLANs, VLSM addressing, inter-VLAN routing, Linux DHCP and Wireshark analysis.',
    'evidence.sae103.c2': 'Field WiFi measurements, 2.4 GHz / 5 GHz comparison and radio coverage analysis.',
    'evidence.sae104.c3': 'Building a structured, responsive and maintainable multi-page HTML/CSS website.',
    'evidence.sae105.c3': 'Developing a Python/PowerShell tool with JSON exchange, PyQt5 UI and file processing.',
    'evidence.saegns3.c1': 'Building a full infrastructure with VLANs, routing, network services, ACLs and port-security.',
    'evidence.sae202.c2': 'Characterising a communicating system with ESP32, audio streams, WiFi, VS1053 registers and MQTT control.',
    'evidence.sae203.c3': 'SQL modelling, Django development, Python debugging, API work and tests in a business application.',
    'evidence.sae302.c1': 'AC21.06: pair work on a Git repository I created and managed, with task sharing and integration of my teammate\'s work.',
    'evidence.sae302.c2': 'AC22.05: checking the result against the MoSCoW specification and analysing the compliance gaps.',
    'evidence.sae302.c3': 'AC23.02 to AC23.05: PyQt6 application built from the specification, TCP client/server, MariaDB installation and data access.',

    'contact.tag':    'Let\'s connect',
    'contact.title':  'Get in touch',
    'contact.subtitle': 'Open to internship opportunities and collaborations',
    'contact.linkedin.handle': 'Nathan Schneider Fetique',
    'contact.github.handle':   '@QuantumCommit7',
    'contact.note':   'Feel free to reach out if you have an internship opportunity or just want to collaborate on something.',

    'footer.text': '© 2026 Nathan Schneider Fetique - Networks & Telecommunications, IUT de Colmar',
  }
};

/* ===== PROJECT CARD CONFIG ===== */
const projectCardGroups = {
  s1: [
    {
      key: 'sae101',
      tag: 'Projet 1.01',
      statusKey: 'card.status.completed',
      titleKey: 'sae101.title',
      descKey: 'sae101.desc',
      reflectKey: 'sae101.reflect',
      competences: [{ key: 'c1', evidenceKey: 'evidence.sae101.c1' }],
      badges: [
        { label: 'Cybersécurité', color: 'red' },
        { label: 'Cheval de Troie', color: 'orange' },
        { label: 'PowerPoint', color: 'purple' },
      ],
    },
    {
      key: 'sae102',
      tag: 'Projet 1.02',
      statusKey: 'card.status.completed',
      titleKey: 'sae102.title',
      descKey: 'sae102.desc',
      reflectKey: 'sae102.reflect',
      competences: [{ key: 'c1', evidenceKey: 'evidence.sae102.c1' }],
      badges: [
        { label: 'EVE-NG', color: 'green' },
        { label: 'VLAN 802.1Q', color: 'orange' },
        { label: 'VLSM', color: 'blue' },
        { label: 'Cisco IOS', color: 'green' },
        { label: 'VTP v2', color: 'purple' },
      ],
    },
    {
      key: 'sae103',
      tag: 'Projet 1.03',
      statusKey: 'card.status.completed',
      titleKey: 'sae103.title',
      descKey: 'sae103.desc',
      reflectKey: 'sae103.reflect',
      competences: [{ key: 'c2', evidenceKey: 'evidence.sae103.c2' }],
      badges: [
        { label: 'WiFi', color: 'blue' },
        { label: '802.11', color: 'orange' },
        { label: '2.4 GHz', color: 'green' },
        { label: '5 GHz', color: 'purple' },
        { label: 'Mesures terrain', color: 'red' },
      ],
    },
    {
      key: 'sae104',
      tag: 'Projet 1.04',
      statusKey: 'card.status.completed',
      titleKey: 'sae104.title',
      descKey: 'sae104.desc',
      reflectKey: 'sae104.reflect',
      competences: [{ key: 'c3', evidenceKey: 'evidence.sae104.c3' }],
      badges: [
        { label: 'HTML5', color: 'orange' },
        { label: 'CSS3', color: 'blue' },
        { label: 'Flexbox', color: 'purple' },
        { label: 'Responsive', color: 'green' },
      ],
    },
    {
      key: 'sae105',
      tag: 'Projet 1.05',
      statusKey: 'card.status.completed',
      titleKey: 'sae105.title',
      descKey: 'sae105.desc',
      reflectKey: 'sae105.reflect',
      competences: [{ key: 'c3', evidenceKey: 'evidence.sae105.c3' }],
      badges: [
        { label: 'Python', color: 'blue' },
        { label: 'PyQt5', color: 'purple' },
        { label: 'PowerShell', color: 'orange' },
        { label: 'pathlib', color: 'green' },
      ],
    },
  ],
  s2: [
    {
      key: 'saegns3',
      tag: 'Projet 2.01',
      statusKey: 'card.status.completed',
      titleKey: 'saegns3.title',
      descKey: 'saegns3.desc',
      reflectKey: 'saegns3.reflect',
      competences: [{ key: 'c1', evidenceKey: 'evidence.saegns3.c1' }],
      badges: [
        { label: 'GNS3', color: 'green' },
        { label: 'Cisco IOS', color: 'blue' },
        { label: 'RIPv2', color: 'orange' },
        { label: 'ACL', color: 'purple' },
        { label: 'port-security', color: 'red' },
      ],
    },
    {
      key: 'sae202',
      tag: 'Projet 2.02',
      statusKey: 'card.status.completed',
      titleKey: 'sae202.title',
      descKey: 'sae202.desc',
      reflectKey: 'sae202.reflect',
      competences: [{ key: 'c2', evidenceKey: 'evidence.sae202.c2' }],
      badges: [
        { label: 'ESP32 HUZZAH32', color: 'orange' },
        { label: 'VS1053', color: 'red' },
        { label: 'WiFiManager', color: 'blue' },
        { label: 'MQTT', color: 'green' },
        { label: 'Arduino C', color: 'purple' },
      ],
    },
    {
      key: 'sae203',
      tag: 'Projet 2.03',
      statusKey: 'card.status.highlight',
      titleKey: 'sae203.title',
      descKey: 'sae203.desc',
      reflectKey: 'sae203.reflect',
      featured: true,
      competences: [{ key: 'c3', evidenceKey: 'evidence.sae203.c3' }],
      badges: [
        { label: 'Django', color: 'orange' },
        { label: 'SQL', color: 'blue' },
        { label: 'CRUD', color: 'green' },
        { label: 'API', color: 'purple' },
        { label: 'Linux', color: 'red' },
      ],
    },
  ],
  final: [
    {
      key: 'project-final',
      tagKey: 'project.final.tag',
      statusKey: 'card.status.soon',
      titleKey: 'project.final.title',
      descKey: 'project.final.desc',
      badges: [],
      noDetail: true,
    },
  ],
  year2: [
    {
      key: 'sae302',
      tagKey: 'project.sae302.tag',
      statusKey: 'project.sae302.status',
      titleKey: 'project.sae302.title',
      descKey: 'project.sae302.desc',
      reflectKey: 'project.sae302.reflect',
      competences: [
        { key: 'c3', evidenceKey: 'evidence.sae302.c3' },
        { key: 'c1', evidenceKey: 'evidence.sae302.c1' },
        { key: 'c2', evidenceKey: 'evidence.sae302.c2' },
      ],
      badges: [
        { label: 'Python', color: 'blue' },
        { label: 'PyQt6', color: 'purple' },
        { label: 'Dijkstra', color: 'orange' },
        { label: 'TCP', color: 'green' },
        { label: 'MariaDB', color: 'red' },
      ],
    },
  ],
};

const skillProjectMap = {
  c1: ['sae101', 'sae102', 'saegns3', 'sae302'],
  c2: ['sae103', 'sae202', 'sae302'],
  c3: ['sae104', 'sae105', 'sae203', 'sae302'],
};

const htmlEntities = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

const documentLabels = {
  'Doc/SAE%201.05/Sujet%20SAE%20105.pdf': { fr: 'Sujet du projet 1.05.pdf', en: 'Project 1.05 brief.pdf' },
  'Doc/SAE%201.04/Sujet%20SAE%20104.pdf': { fr: 'Sujet du projet 1.04.pdf', en: 'Project 1.04 brief.pdf' },
  'Doc/SAE%201.03/SAE%20103%20D%C3%A9couvrir%20un%20dispositif%20de%20transmission.pdf': { fr: 'Sujet du projet 1.03.pdf', en: 'Project 1.03 brief.pdf' },
  'Doc/SAE%201.02/SAE1.02_CahierDesCharges.pdf': { fr: 'Cahier des charges du projet 1.02.pdf', en: 'Project 1.02 specification.pdf' },
  'Doc/SAE%201.02/SAE1.02.2024-1.pdf': { fr: 'Sujet du projet 1.02.pdf', en: 'Project 1.02 brief.pdf' },
  'Doc/SAE%202.02/SAE202-Web_Radio-1.pdf': { fr: 'Sujet du projet Web Radio ESP32.pdf', en: 'ESP32 Web Radio project brief.pdf' },
  'Doc/SAE%202.01/sujet-SAE2.01.pdf': { fr: 'Sujet du projet 2.01.pdf', en: 'Project 2.01 brief.pdf' },
  'Doc/SAE%202.03/Gantt_SAE203_v8%281%29.xlsx': { fr: 'Diagramme de Gantt du projet.xlsx', en: 'Project Gantt chart.xlsx' },
  'Doc/SAE%202.03/Fiche_Procedure_SAE203.docx': { fr: 'Procédure de déploiement du projet.docx', en: 'Project deployment procedure.docx' },
  'Doc/Les_Nameks/SAE302_Bilan_projet.pdf': { fr: 'Bilan de projet SAÉ 3.02 (cahier des charges MoSCoW, organisation, planning).pdf', en: 'SAÉ 3.02 project review (MoSCoW specification, organisation, schedule).pdf' },
  'Doc/Les_Nameks/SAE302_IAGraphie.pdf': { fr: 'IAGraphie : déclaration d\'usage de l\'IA.pdf', en: 'IAGraphie: AI usage statement.pdf' },
};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => htmlEntities[char]);
}

function getDocumentName(src) {
  const label = documentLabels[src];
  if (label) return label[currentLang] || label.fr;
  return decodeURIComponent(src.split('/').pop()).replace(/SAÉ|SAE/gi, currentLang === 'fr' ? 'Projet' : 'Project');
}

function getBaseText(key) {
  return translations.fr[key] || '';
}

function renderProjectEvidence(project) {
  const competences = project.competences || [];
  if (!competences.length) return '';

  const items = competences.map(item => `
        <li>
          <span class="project-skill-code">${escapeHTML(item.key.toUpperCase())}</span>
          <span data-i18n="${escapeHTML(item.evidenceKey)}">${getBaseText(item.evidenceKey)}</span>
        </li>
      `).join('');

  return `
      <div class="project-evidence">
        <h4 data-i18n="project.evidence.title">${getBaseText('project.evidence.title')}</h4>
        <ul>${items}</ul>
      </div>`;
}

function renderProjectCard(project) {
  const featuredClass = project.featured ? ' featured' : '';
  const statusClass = project.featured ? ' card-status--featured' : '';
  const tag = project.tagKey ? getBaseText(project.tagKey) : project.tag;
  const competences = project.competences || [];
  const competenceAttr = competences.length
    ? ` data-competences="${escapeHTML(competences.map(item => item.key).join(' '))}"`
    : '';
  const badges = (project.badges || [])
    .map(badge => `<span class="badge badge-${badge.color}">${escapeHTML(badge.label)}</span>`)
    .join('');
  const reflect = project.reflectKey
    ? `<p class="card-reflect" data-i18n="${escapeHTML(project.reflectKey)}">${getBaseText(project.reflectKey)}</p>`
    : '';
  const evidence = renderProjectEvidence(project);
  const tags = badges ? `<div class="card-tags">${badges}</div>` : '';
  const detailButton = project.noDetail ? '' : `<button class="card-detail-btn" type="button" data-i18n="modal.btn.detail" aria-haspopup="dialog">${getBaseText('modal.btn.detail')}</button>`;

  return `
    <article class="project-card fade-in visible${featuredClass}"${project.noDetail ? '' : ` data-project="${escapeHTML(project.key)}"`}${competenceAttr}>
      <div class="card-header">
        <span class="card-tag"${project.tagKey ? ` data-i18n="${escapeHTML(project.tagKey)}"` : ''}>${escapeHTML(tag)}</span>
        <div class="card-status${statusClass}" data-i18n="${escapeHTML(project.statusKey)}">${getBaseText(project.statusKey)}</div>
      </div>
      <h3 class="card-title" data-i18n="${escapeHTML(project.titleKey)}">${getBaseText(project.titleKey)}</h3>
      <p class="card-desc" data-i18n="${escapeHTML(project.descKey)}">${getBaseText(project.descKey)}</p>
      ${reflect}
      ${evidence}
      ${tags}
      ${detailButton}
    </article>`;
}

function bindProjectDetailButtons() {
  document.querySelectorAll('[data-project] .card-detail-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const key = btn.closest('[data-project]').dataset.project;
      openModal(key, btn);
    });
  });
}

function bindSkillDetailButtons() {
  document.querySelectorAll('[data-skill-modal]').forEach(btn => {
    if (btn.dataset.skillBound) return;
    btn.dataset.skillBound = 'true';
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openModal(btn.dataset.skillModal, btn);
    });
  });
}

function getProjectConfig(projectKey) {
  return Object.values(projectCardGroups)
    .flat()
    .find(project => project.key === projectKey);
}

let activeSkillFilter = null;

function updateSkillFilterBar() {
  const bar = document.getElementById('skill-filter-bar');
  const label = document.getElementById('skill-filter-label');
  if (!bar || !label) return;
  bar.hidden = !activeSkillFilter;
  if (!activeSkillFilter) return;
  const prefix = translations[currentLang]['filter.label'] || translations.fr['filter.label'];
  label.textContent = `${prefix} ${getSkillTitle(activeSkillFilter)}`;
}

function clearSkillFilter() {
  activeSkillFilter = null;
  document.querySelectorAll('.project-card').forEach(card => {
    card.classList.remove('is-skill-match', 'is-skill-dimmed');
  });
  updateSkillFilterBar();
}

function showSkillProjects(skillKey) {
  const projectKeys = skillProjectMap[skillKey] || [];
  activeSkillFilter = skillKey;

  document.querySelectorAll('[data-semester-block]').forEach(block => {
    block.classList.remove('is-collapsed');
  });
  updateSemesterToggleLabels();

  document.querySelectorAll('.project-card').forEach(card => {
    const projectKey = card.dataset.project;
    const isMatch = Boolean(projectKey) && projectKeys.includes(projectKey);
    card.classList.toggle('is-skill-match', isMatch);
    card.classList.toggle('is-skill-dimmed', projectKeys.length > 0 && !isMatch);
  });
  updateSkillFilterBar();

  const projectsSection = document.getElementById('projets');
  projectsSection?.scrollIntoView({
    behavior: shouldReduceMotion() ? 'auto' : 'smooth',
    block: 'start',
  });

  const firstMatch = projectKeys
    .map(projectKey => document.querySelector(`[data-project="${projectKey}"]`))
    .find(Boolean);

  if (firstMatch) {
    firstMatch.setAttribute('tabindex', '-1');
    window.setTimeout(() => firstMatch.focus({ preventScroll: true }), shouldReduceMotion() ? 0 : 350);
  }
}

function bindSkillProjectButtons() {
  document.querySelectorAll('[data-skill-projects]').forEach(btn => {
    if (btn.dataset.skillProjectsBound) return;
    btn.dataset.skillProjectsBound = 'true';
    btn.addEventListener('click', () => showSkillProjects(btn.dataset.skillProjects));
  });
  document.getElementById('skill-filter-reset')?.addEventListener('click', clearSkillFilter);
}

function renderProjectCards() {
  document.querySelectorAll('[data-project-grid]').forEach(grid => {
    const groupKey = grid.dataset.projectGrid;
    const projects = projectCardGroups[groupKey] || [];
    grid.innerHTML = projects.map(renderProjectCard).join('');
  });
  bindProjectDetailButtons();
}

/* ===== STATE ===== */
let currentLang = 'fr';
const reducedMotionQuery = window.matchMedia
  ? window.matchMedia('(prefers-reduced-motion: reduce)')
  : { matches: false };

function shouldReduceMotion() {
  return reducedMotionQuery.matches;
}

/* ===== LANGUAGE TOGGLE ===== */
function applyTranslations(lang) {
  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const value = t[key];
    if (value !== undefined) el.innerHTML = value;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const value = t[el.dataset.i18nAria];
    if (value !== undefined) el.setAttribute('aria-label', value);
  });
  document.querySelectorAll('[data-project] .card-detail-btn').forEach(btn => {
    const projectKey = btn.closest('[data-project]')?.dataset.project;
    const project = projectKey ? getProjectConfig(projectKey) : null;
    if (!project) return;
    const title = t[project.titleKey] || translations.fr[project.titleKey] || projectKey;
    const prefix = lang === 'fr' ? 'Voir les détails de ' : 'View details for ';
    btn.setAttribute('aria-label', `${prefix}${title}`);
  });
  document.documentElement.setAttribute('lang', lang);
  updateSemesterToggleLabels();
  updateSkillFilterBar();
}

function toggleLanguage() {
  currentLang = currentLang === 'fr' ? 'en' : 'fr';
  applyTranslations(currentLang);
  const btn = document.getElementById('lang-toggle');
  btn.textContent = currentLang === 'fr' ? 'EN' : 'FR';
}

document.getElementById('lang-toggle').addEventListener('click', () => toggleLanguage());

/* ===== COLLAPSIBLE SEMESTERS ===== */
function updateSemesterToggleLabels() {
  document.querySelectorAll('[data-semester-block]').forEach(block => {
    const toggle = block.querySelector('[data-semester-toggle]');
    const state = block.querySelector('[data-semester-state]');
    const title = toggle?.querySelector('[data-i18n]');
    if (!toggle || !state) return;

    const isCollapsed = block.classList.contains('is-collapsed');
    const stateKey = isCollapsed ? 'semester.toggle.show' : 'semester.toggle.hide';
    const stateText = translations[currentLang][stateKey] || translations.fr[stateKey];

    state.textContent = stateText;
    toggle.setAttribute('aria-expanded', String(!isCollapsed));
    toggle.setAttribute('aria-label', `${title?.textContent || ''} - ${stateText}`);
  });
}

function initSemesterToggles() {
  document.querySelectorAll('[data-semester-toggle]').forEach(toggle => {
    if (toggle.dataset.semesterBound) return;
    toggle.dataset.semesterBound = 'true';

    toggle.addEventListener('click', () => {
      const block = toggle.closest('[data-semester-block]');
      if (!block) return;
      block.classList.toggle('is-collapsed');
      updateSemesterToggleLabels();
    });
  });
  updateSemesterToggleLabels();
}

/* ===== HAMBURGER MENU ===== */
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

// Close menu when a link is clicked
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Close menu on outside click
document.addEventListener('click', e => {
  if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }
});

/* ===== NAVBAR SCROLL STYLE ===== */
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(sec => sectionObserver.observe(sec));

/* ===== FADE-IN ON SCROLL ===== */
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate skill bars once visible
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.classList.add('animated');
      });
    }
  });
}, { threshold: 0.12 });

function observeFadeElements() {
  document.querySelectorAll('.fade-in:not([data-fade-observed])').forEach(el => {
    el.dataset.fadeObserved = 'true';
    fadeObserver.observe(el);
  });
}

/* Trigger skill bar animation for skill categories specifically */
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.classList.add('animated');
      });
    }
  });
}, { threshold: 0.2 });

function observeSkillCategories() {
  document.querySelectorAll('.skill-category:not([data-skill-observed])').forEach(el => {
    el.dataset.skillObserved = 'true';
    skillObserver.observe(el);
  });
}

/* ===== INIT ===== */
renderProjectCards();
bindSkillDetailButtons();
bindSkillProjectButtons();
initSemesterToggles();
observeFadeElements();
observeSkillCategories();
applyTranslations(currentLang);
handleNavbarScroll();

/* =============================================
   MODAL PROJETS
   ============================================= */

/* =============================================
   SAÉ 3.02 : FICHES COMPÉTENCES (e-portfolio)
   Matrice imposée : 1. Contexte · 2. AC ciblés · 3. Réflexion · 4. Traces
   AC cités textuellement depuis le PN BUT R&T 2022 (annexe 22),
   fiche « SAÉ 3.02 : Développer des applications communicantes ».
   ============================================= */
const SAE302_REPO = 'https://github.com/QuantumCommit7/Les_Nameks';
const SAE302_COMMITS = {
  '817bae6': '817bae65616c5f3292cf6f3ef232ea569c5eb4d8',
  '2163d60': '2163d60b320dab495b38e758b78eecb821566d6c',
  'a23e481': 'a23e481713133c66333dc989695838f42a08db49',
  '65cb2d1': '65cb2d176c5eb88b6d754a58b434591b6fa20c24',
  'fe41c01': 'fe41c0151bd7835ba609fb784cff48782da0bf26',
  'd7f4c0d': 'd7f4c0d6d30cb63668750f94068393d2fe085d8f',
  '1a3d618': '1a3d618a60fdfad5a54422cbfdb0a5e312f9c183',
  '92f2000': '92f2000333eb17970362d4650a87cb165bee883f',
  'b9c50cc': 'b9c50cc337d9c11c9d2970933c7069d064354848',
  'e87a0f6': 'e87a0f6faf0190b0bba6a4c9952a90c050396129',
  'aa5133a': 'aa5133a0c8821bede22763ce8d54c00ae06964e4',
  'ba6da13': 'ba6da13679ac52fe62a19749221b0cccd4573830',
};

function sae302Link(href, label) {
  return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

function sae302Commit(sha) {
  return sae302Link(`${SAE302_REPO}/commit/${SAE302_COMMITS[sha]}`, `<code>${sha}</code>`);
}

function sae302File(sha, path) {
  return sae302Link(`${SAE302_REPO}/blob/${SAE302_COMMITS[sha]}/${path}`, `<code>${path}</code>`);
}

const SAE302_DOCS = {
  bilan: 'Doc/Les_Nameks/SAE302_Bilan_projet.pdf',
  ia: 'Doc/Les_Nameks/SAE302_IAGraphie.pdf',
};

/* Extraits copiés tels quels depuis mes commits (avant la phase assistée par IA). */
const SAE302_CODE = {
  dijkstra: `def dijkstra(graph, start, stop):
    """
    Fonction basée sur l'algorithme de dijkstra. Il va permettre de
    trouver le chemin le plus court dans un graphe pondéré d'un point A
    à un point B.

    Args:
            graph: Objet de la class Graph.
            start: noeud correspondant au point A
            stop: noeud correspondant au point B

    Returns:
        renvoie la liste du parcours pour rejoindre le point A au point B le plus rapidement
    """
    if start not in graph.noeuds or stop not in graph.noeuds:
        return f"les noeuds n'existent pas dans le graphe, créer les avant de débuter"
    detail = {}
    plus_proche = None
    for elt in graph.noeuds:
        if elt == start:
            detail[elt] = {"distance" : 0, "precedent" : None, "traité" : False}
        else:
            detail[elt] = {"distance" : inf, "precedent" : None, "traité" : False}
    while True:
        plus_proche = None
        for elt in detail:
            if detail[elt]["traité"] == True:
                pass
            else:
                if plus_proche == None:
                    plus_proche = elt
                if detail[elt]["distance"] <= detail[plus_proche]["distance"]:
                    plus_proche = elt
        if plus_proche is None:
            break
        detail[plus_proche]["traité"] = True

        if plus_proche == stop:
            break

        for voisin in graph.aretes[plus_proche]:
            distance = detail[plus_proche]["distance"] + graph.aretes[plus_proche][voisin]
            if distance < detail[voisin]["distance"]:
                detail[voisin]["distance"] = distance
                detail[voisin]["precedent"] = plus_proche

    if detail[stop]["distance"] == inf:
        return f"aucun lien existant, connexion impossible"

    chemin = []
    actuel = stop
    while actuel != start:
        chemin.append(actuel)
        actuel = detail[actuel]["precedent"]
    chemin.append(actuel)
    chemin.reverse()
    return chemin`,
  client: `ADRESSE_SERVEUR = "10.128.238.191"
PORT = 5000
MESSAGE = "Bonjour depuis Windows !"


try:
    # Le context manager ferme la socket, même si une erreur survient.
    with socket.create_connection((ADRESSE_SERVEUR, PORT), timeout=5) as client:
        client.sendall(MESSAGE.encode("utf-8"))
        # Signale au serveur que tout le message a été envoyé.
        client.shutdown(socket.SHUT_WR)

    print("Message envoyé avec succès.")
except OSError as erreur:
    print(
        f"Connexion impossible à {ADRESSE_SERVEUR}:{PORT}. "
        f"Vérifiez que le serveur est lancé et que le port {PORT} est accessible. "
        f"Détail : {erreur}"
    )
    sys.exit(1)`,
  insert: `connexion_db = pymysql.connect(
    host=configuration["DB_HOST"],
    port=configuration["DB_PORT"],
    user=configuration["DB_USER"],
    password=configuration["DB_PASSWORD"],
    database=configuration["DB_NAME"],
    connect_timeout=5,
    charset="utf8mb4",
)

with connexion_db.cursor() as curseur:
    curseur.execute(
        """INSERT INTO statistiques
           (vehicules_actifs, vehicules_arrives, vehicules_prioritaires,
            temps_moyen_trajet, vehicules_attente_feu, vehicules_bouchon)
           VALUES (%s, %s, %s, %s, %s, %s)""",
        (
            donnees["vehicules_actifs"],
            donnees["vehicules_arrives"],
            donnees["vehicules_prioritaires"],
            donnees["temps_moyen_trajet"],
            donnees["vehicules_attente_feu"],
            donnees["vehicules_bouchon"],
        ),
    )
connexion_db.commit()`,
};

function buildSae302(lang) {
  const fr = lang === 'fr';
  const c = sae302Commit;
  const docBilan = sae302Link(SAE302_DOCS.bilan, fr ? 'Bilan de projet (PDF)' : 'Project review (PDF)');
  const docIa = sae302Link(SAE302_DOCS.ia, fr ? 'IAGraphie (PDF)' : 'IAGraphie (PDF)');

  const figures = {
    graphe: {
      src: 'Doc/Les_Nameks/SAE302_graphe_de_test.png',
      alt: fr
        ? 'Fenêtre du simulateur de trafic : graphe de 26 carrefours, feux verts et rouges, véhicules en circulation et panneau de statistiques.'
        : 'Traffic simulator window: 26-junction graph, green and red lights, moving vehicles and statistics panel.',
      caption: fr
        ? '<strong>Figure 1. Recette de la simulation, capture du 8 novembre 2026.</strong> Le graphe de test est chargé en densité « Fort » : 26 carrefours (A à Z), des routes pondérées, des feux verts et rouges, 20 véhicules actifs. Le panneau « Statistiques » affiche les six mesures envoyées au serveur Debian.'
        : '<strong>Figure 1. Simulation acceptance test, screenshot of 8 November 2026.</strong> Test graph loaded at “Fort” (high) density: 26 junctions (A to Z), weighted roads, green and red lights, 20 active vehicles. The “Statistiques” panel shows the six measures the application sends to the Debian server.',
    },
    dijkstra: {
      src: 'Doc/Les_Nameks/SAE302_trajet_Dijkstra.png',
      narrow: true,
      alt: fr
        ? 'Zoom sur le graphe : le trajet du véhicule sélectionné est surligné en orange de B à Q en passant par G, F, L et P.'
        : 'Zoom on the graph: the selected vehicle route is highlighted in orange from B to Q through G, F, L and P.',
      caption: fr
        ? '<strong>Figure 2. Trajet calculé par Dijkstra pour le véhicule sélectionné, surligné en orange.</strong> Le chemin va de B à Q en passant par G, F, L et P. Coût total : 5 + 4 + 5 + 4 + 4 = 22. Les détours (par A entre B et F, par M entre L et Q) coûtent plus cher, ce qui se vérifie à la main.'
        : '<strong>Figure 2. Route computed by Dijkstra for the selected vehicle, highlighted in orange.</strong> The path goes from B to Q through G, F, L and P, at a cost of 5 + 4 + 5 + 4 + 4 = 22. The possible detours (via A between B and F, via M between L and Q) cost more, so the result can be checked by hand.',
    },
  };

  const code = {
    dijkstra: {
      code: SAE302_CODE.dijkstra,
      caption: fr
        ? `<strong>Extrait 1 : ${sae302File('fe41c01', 'application/dijkstra.py')}, commit ${c('fe41c01')} du 15/09/2026.</strong> J'ai écrit cette fonction et sa docstring avant la phase assistée par l'IA. À chaque tour, l'algorithme prend le nœud non traité le plus proche du départ et améliore la distance de ses voisins. Il reconstruit ensuite le chemin en remontant les « précédents ».`
        : `<strong>Excerpt 1: ${sae302File('fe41c01', 'application/dijkstra.py')}, commit ${c('fe41c01')} of 15/09/2026.</strong> Function and docstring written by me, before the AI-assisted phase. Each round picks the closest unprocessed node, improves its neighbours’ distances, then the path is rebuilt by walking back through the “previous” nodes.`,
    },
    client: {
      code: SAE302_CODE.client,
      caption: fr
        ? `<strong>Extrait 2 : ${sae302File('92f2000', 'reseau/client.py')}, commit ${c('92f2000')} du 12/10/2026.</strong> Première version de mon client TCP. <code>shutdown(SHUT_WR)</code> prévient le serveur que le message est complet. Je l'ai remplacé plus tard par un saut de ligne final, pour envoyer un relevé toutes les 5 secondes.`
        : `<strong>Excerpt 2: ${sae302File('92f2000', 'reseau/client.py')}, commit ${c('92f2000')} of 12/10/2026.</strong> First version of my TCP client. <code>shutdown(SHUT_WR)</code> tells the server the message is complete; I later replaced it with a trailing newline so a reading could be sent every 5 seconds.`,
    },
    insert: {
      code: SAE302_CODE.insert,
      caption: fr
        ? `<strong>Extrait 3 : ${sae302File('e87a0f6', 'reseau/serveur.py')}, commit ${c('e87a0f6')} du 12/10/2026.</strong> Le serveur insère un relevé dans MariaDB. PyMySQL remplit les <code>%s</code>, jamais une concaténation de texte : la requête résiste à l'injection SQL.`
        : `<strong>Excerpt 3: ${sae302File('e87a0f6', 'reseau/serveur.py')}, commit ${c('e87a0f6')} of 12/10/2026.</strong> Inserting a reading into MariaDB. The <code>%s</code> placeholders are filled by PyMySQL, never by string concatenation, which protects against SQL injection.`,
    },
  };

  const T = fr ? {
    tag: 'SAÉ 3.02',
    title: 'Développer des applications communicantes',
    lead: 'SAÉ 3.02 de BUT 2 (semestre 3), couplée à la ressource R3.09 Programmation événementielle. Avec Lommé Sichard, mon binôme du groupe Les_Nameks, j\'ai développé un simulateur de trafic routier en Python/PyQt6. Point de départ : un cahier des charges de onze fonctionnalités, classées selon la méthode MoSCoW. L\'application représente les routes par un graphe pondéré et calcule les itinéraires avec Dijkstra. Véhicules, feux et véhicules prioritaires circulent à l\'écran. Toutes les 5 secondes, l\'application envoie six statistiques en JSON sur TCP à un serveur Python installé sur une VM Debian, qui les enregistre dans MariaDB. La fiche nationale de la SAÉ cible les trois compétences du tronc commun. Je les détaille ci-dessous avec la même matrice.',
    meta: [
      ['Période', 'Du 9 septembre au 15 novembre 2026 (rendu)'],
      ['Équipe', 'Binôme Les_Nameks : Nathan Schneider Fetique et Lommé Sichard'],
      ['Mon rôle (planning)', 'Dépôt GitHub, graphe, algorithmes, interface graphique, tests, débogage et intégration'],
      ['Dépôt Git (public)', sae302Link(SAE302_REPO, 'github.com/QuantumCommit7/Les_Nameks')],
      ['Technologies', 'Python 3, PyQt6, sockets TCP, threads, JSON, MariaDB, PyMySQL, Debian, Git'],
      ['Usage de l\'IA', `Déclaré dans l'${docIa}. Nous avons écrit les fondations, l'IA a beaucoup aidé sur la phase finale.`],
    ],
    navLabel: 'Aller à une fiche compétence',
    steps: ['Contexte de la compétence et situation professionnelle', 'Apprentissages critiques ciblés', 'Description réflexive de l\'activité', 'Traces et preuves vérifiables'],
    why: 'Lien avec ma tâche :',
    tracesTypes: { commit: 'Commit', code: 'Code', capture: 'Capture', doc: 'Document' },
  } : {
    tag: 'SAÉ 3.02',
    title: 'Developing networked applications',
    lead: 'Year-2 SAÉ 3.02 (semester 3), run alongside the R3.09 Event-driven programming module. Working in a pair with Lommé Sichard (team Les_Nameks), we built a Python/PyQt6 road-traffic simulator from a specification of eleven features prioritised with the MoSCoW method. The application models roads as a weighted graph, computes routes with Dijkstra and animates vehicles, traffic lights and priority vehicles. Every 5 seconds it sends six statistics, as JSON over TCP, to a Python server on a Debian VM, which stores them in MariaDB. The national SAÉ sheet targets the three core skills; each one is detailed below using the same matrix. Official learning outcomes (AC) are quoted in French, as written in the national programme.',
    meta: [
      ['Period', '9 September to 15 November 2026 (submission)'],
      ['Team', 'Les_Nameks pair: Nathan Schneider Fetique and Lommé Sichard'],
      ['My role (schedule)', 'GitHub repository, graph, algorithms, GUI, testing, debugging and integration'],
      ['Git repository (public)', sae302Link(SAE302_REPO, 'github.com/QuantumCommit7/Les_Nameks')],
      ['Technologies', 'Python 3, PyQt6, TCP sockets, threads, JSON, MariaDB, PyMySQL, Debian, Git'],
      ['AI usage', `Declared in the ${docIa}: foundations written by us, final phase heavily assisted`],
    ],
    navLabel: 'Jump to a skill sheet',
    steps: ['Skill context and professional situation', 'Targeted learning outcomes (AC)', 'Reflective account of the work', 'Verifiable traces and evidence'],
    why: 'How my task fits:',
    tracesTypes: { commit: 'Commit', code: 'Code', capture: 'Screenshot', doc: 'Document' },
  };

  const sheets = [
    {
      key: 'c3',
      code: 'C3',
      title: fr ? 'Créer des outils et applications informatiques pour les R&T' : 'Create IT tools and applications for networks & telecoms',
      level: fr ? 'Niveau 2 : Développer une application R&T' : 'Level 2: Develop an R&T application',
      context: fr
        ? `<p>Situation : <strong>conception de l'architecture logicielle, puis développement d'une application client/serveur</strong> à partir d'un cahier des charges. Le cadre technique était imposé. L'application tourne sous Windows en Python, le serveur sur une VM Debian, et seul le serveur interroge la base MariaDB.</p>
           <p>J'ai découpé l'application en modules indépendants. Le modèle (<code>graphes.py</code>, <code>dijkstra.py</code>, <code>vehicule.py</code>) ignore l'interface, et la partie réseau (<code>reseau/</code>) ignore les deux. Je peux donc modifier ou tester une partie sans toucher aux autres.</p>`
        : `<p>Situation: <strong>designing the software architecture, then developing a client/server application</strong> from a specification. The technical frame was fixed: a Windows application in Python, a server on a Debian VM, and a MariaDB database queried only by the server.</p>
           <p>I split the application into independent modules: the model (<code>graphes.py</code>, <code>dijkstra.py</code>, <code>vehicule.py</code>) does not depend on the interface, and the network layer (<code>reseau/</code>) depends on neither. That is how a professional tool is organised so each part can evolve and be tested on its own.</p>`,
      acs: [
        {
          code: 'AC23.02',
          text: 'Développer une application à partir d\'un cahier des charges donné, pour le Web ou les périphériques mobiles',
          en: 'Develop an application from a given specification, for the Web or mobile devices',
          why: fr
            ? 'Le bilan note les quatre fonctionnalités « Must » comme réalisées : graphe pondéré, Dijkstra, visualisation des trajets, véhicules d\'urgence. Petite nuance. J\'ai livré une application de bureau PyQt6, pas une application Web ou mobile. La fiche de la SAÉ l\'accepte, puisqu\'elle cite « une interface graphique, une application mobile ou une interface Web ».'
            : 'The application delivers the four “Must” features of the specification (weighted graph, Dijkstra, route display, emergency vehicles), all marked “done” in the project review. Caveat: it is a PyQt6 desktop application, not a Web or mobile one; the SAÉ sheet accepts “a graphical interface, a mobile application or a Web interface”.',
        },
        {
          code: 'AC23.03',
          text: 'Utiliser un protocole réseau pour programmer une application client/serveur',
          en: 'Use a network protocol to program a client/server application',
          why: fr
            ? 'J\'ai programmé la liaison en sockets TCP sur le port 5000. Le client envoie un relevé JSON. Le serveur accepte les connexions et confie chaque client à son propre thread.'
            : 'I programmed the TCP socket link on port 5000: the client sends a JSON reading, the server accepts connections and handles each client in its own thread.',
        },
        {
          code: 'AC23.04',
          text: 'Installer, administrer un système de gestion de données',
          en: 'Install and administer a data management system',
          why: fr
            ? 'J\'ai écrit le script qui installe MariaDB sous Debian (<code>installer.sh</code>), le script SQL qui crée la base <code>simulation_trafic</code> et sa table <code>statistiques</code>, et un test de connexion. Les identifiants restent dans un fichier <code>.env</code> que Git ne suit jamais.'
            : 'I wrote the MariaDB install script for Debian (<code>installer.sh</code>), the SQL script that creates the <code>simulation_trafic</code> database and <code>statistiques</code> table, and a connection test. Credentials are read from a <code>.env</code> file that is never committed.',
        },
        {
          code: 'AC23.05',
          text: 'Accéder à un ensemble de données depuis une application et/ou un site web',
          en: 'Access a data set from an application and/or a website',
          why: fr
            ? 'Le serveur insère les six mesures dans MariaDB avec PyMySQL et une requête paramétrée. L\'application Windows ne touche jamais la base. Elle passe par le serveur, et le port 3306 reste fermé au réseau.'
            : 'The server inserts the six measures into MariaDB through PyMySQL with a parameterised query. The Windows application never reaches the database directly: it goes through the server, so port 3306 never has to be opened on the network.',
        },
      ],
      reflection: fr
        ? `<p><strong>Ce que j'ai fait et ma démarche.</strong> J'ai construit le projet couche par couche, en validant chacune avant d'attaquer la suivante. La classe <code>Graphes</code> d'abord (13 septembre), puis Dijkstra (14 et 15 septembre), puis la classe <code>Vehicule</code> avec une <strong>simulation en console</strong> sur un graphe de test (25 septembre). L'interface graphique et les feux sont arrivés début octobre, le réseau et la base de données le 12 octobre. Grâce aux tests en console, je savais tout de suite si un bug venait de l'algorithme ou de l'affichage.</p>
           <p><strong>Difficultés rencontrées et solutions.</strong></p>
           <ul class="reflect-list">
             <li><strong>Échanges réseau.</strong> Mon premier serveur acceptait une seule connexion, puis s'arrêtait. Le client marquait la fin du message en fermant son côté écriture. Ce fonctionnement ne tenait pas, car l'application doit envoyer un relevé toutes les 5 secondes sans figer l'interface. J'ai déplacé l'envoi dans un thread protégé par un verrou, pour que deux envois ne se chevauchent jamais. Le serveur lance maintenant un thread par client. Chaque message se termine par un saut de ligne et ne dépasse pas 64 Kio.</li>
             <li><strong>Environnement Python.</strong> La version « embarquée » de Python n'a pas pip. Résultat : des erreurs d'import, et impossible d'installer PyQt6. Un environnement virtuel créé sur une installation complète de Python a réglé le problème.</li>
             <li><strong>Base de données et déploiement.</strong> Quatre erreurs se sont enchaînées sous Debian : erreur 1045 (mot de passe et privilèges), fichier <code>.env</code> absent, migration oubliée, fins de ligne Windows qui cassaient le script shell. Un script de déploiement unique règle tout. Il exécute chaque étape dans l'ordre et teste la connexion à la fin.</li>
             <li><strong>Algorithme.</strong> Quand aucun chemin n'existait, ma première version de Dijkstra (extrait 1) renvoyait une phrase d'erreur. L'appelant recevait tantôt une liste, tantôt du texte. La version finale renvoie <code>None</code>, facile à tester. J'en garde une règle simple : une fonction renvoie toujours le même type.</li>
           </ul>
           <p class="sheet-callout"><strong>Usage de l'IA.</strong> Nous avons écrit les fondations entre septembre et octobre : graphe, Dijkstra, véhicules, simulation console, feux, sockets, base de données. En novembre, l'IA (Claude et ChatGPT) a réalisé une grande partie de la phase finale à partir de nos demandes : simplification du code, plusieurs fonctionnalités, docstrings et README. Nous avons relu et testé chaque changement, et l'${docIa} détaille tout. Les extraits de code ci-dessous viennent de mes commits de septembre et octobre, pas de la version finale.</p>
           <p><strong>Ce que j'ai appris.</strong> Je sais maintenant modéliser un problème réel sous forme de graphe et choisir l'algorithme qui convient. J'ai appris à programmer un échange client/serveur fiable : délimiter les messages, utiliser des threads, fixer des délais d'attente. Séparer modèle, interface et réseau m'a permis de faire évoluer une partie sans casser les autres.</p>
           <p><strong>Limites.</strong> Nous n'avons pas fait l'authentification des utilisateurs, pourtant prévue dans la fiche de la SAÉ. Le serveur n'a ni chiffrement ni authentification : il doit rester sur un réseau de TP de confiance. La fonctionnalité « anticipation des zones de trafic dense » (Should) manque aussi. Le déploiement complet sur une VM Debian vierge n'a jamais été validé.</p>`
        : `<p><strong>What I did and how.</strong> I worked layer by layer, validating each one before moving on: the <code>Graphes</code> class (13 September), then Dijkstra (14–15 September), then the <code>Vehicule</code> class and a <strong>console simulation</strong> on a test graph (25 September). Only then came the GUI, the traffic lights (5–6 October), and finally networking and the database (12 October). Testing the model in the console first let me tell an algorithm bug from a display bug.</p>
           <p><strong>Difficulties and how I solved them.</strong></p>
           <ul class="reflect-list">
             <li><strong>Network exchanges.</strong> My first server accepted a single connection and then stopped, and the client marked the end of the message by closing its write side. But the application must send a reading every 5 seconds without freezing the interface. Fix: sending runs in a thread guarded by a lock (two sends never overlap), the server starts one thread per client, and each message ends with a newline and is capped at 64 KiB.</li>
             <li><strong>Python environment.</strong> The “embedded” Python build, without pip, caused import errors and prevented installing PyQt6. Fix: a virtual environment created from a full Python install.</li>
             <li><strong>Database and deployment.</strong> Error 1045 (password and privileges), missing <code>.env</code> file, a forgotten migration step, and Windows line endings breaking the shell script on Debian. Fix: a single deployment script that chains every step and then tests the connection.</li>
             <li><strong>Algorithm.</strong> My first Dijkstra (excerpt 1) returned an error sentence when no path existed, so the caller got either a list or some text. The final version returns <code>None</code>, which is easy to test. Lesson: a function should keep a consistent return type.</li>
           </ul>
           <p class="sheet-callout"><strong>AI usage, stated openly.</strong> The foundations (graph, Dijkstra, vehicles, console simulation, lights, sockets, database) were written by us between September and October. The final November phase (code simplification, several features, docstrings and READMEs) was largely done by AI (Claude and ChatGPT) from our requests, then reviewed and tested by us. This is declared in the ${docIa}. That is why the code excerpts below come from my September–October commits, not from the final version.</p>
           <p><strong>What I learned.</strong> Modelling a real problem as a graph and choosing the right algorithm; programming a reliable client/server exchange (message framing, threads, timeouts); separating model, interface and network so each part can change without breaking the others.</p>
           <p><strong>Limits.</strong> User authentication, listed in the SAÉ sheet, was not implemented: the server has no encryption or authentication and must stay on a trusted lab network. The “anticipate dense traffic areas” feature (Should) was not done, and a full deployment on a fresh Debian VM was not validated.</p>`,
      traces: [
        ['commit', fr ? `${c('2163d60')} Création de la classe Graphes (13/09/2026)` : `${c('2163d60')} Graphes class created (13/09/2026)`],
        ['commit', fr ? `${c('65cb2d1')} Finalisation de Dijkstra v2.2 et isolement des tests (14/09/2026)` : `${c('65cb2d1')} Dijkstra v2.2 finished, tests isolated (14/09/2026)`],
        ['commit', fr ? `${c('fe41c01')} Docstring de la fonction dijkstra (15/09/2026)` : `${c('fe41c01')} Docstring for the dijkstra function (15/09/2026)`],
        ['commit', fr ? `${c('d7f4c0d')} Classe Vehicule finalisée et simulation console fonctionnelle (25/09/2026)` : `${c('d7f4c0d')} Vehicule class finished, working console simulation (25/09/2026)`],
        ['commit', fr ? `${c('92f2000')} Sockets : premier client/serveur TCP (12/10/2026)` : `${c('92f2000')} Sockets: first TCP client/server (12/10/2026)`],
        ['commit', fr ? `${c('b9c50cc')} Déploiement de la base : <code>installer.sh</code>, <code>init_db.sql</code>, <code>tester_db.py</code> (12/10/2026)` : `${c('b9c50cc')} Database deployment: <code>installer.sh</code>, <code>init_db.sql</code>, <code>tester_db.py</code> (12/10/2026)`],
        ['commit', fr ? `${c('e87a0f6')} Base de données v3 : enregistrement des six statistiques (12/10/2026)` : `${c('e87a0f6')} Database v3: storing the six statistics (12/10/2026)`],
        ['code', fr ? 'Extraits 1 à 3 ci-dessous, copiés depuis ces commits' : 'Excerpts 1 to 3 below, copied from those commits'],
        ['capture', fr ? 'Figures 1 et 2 ci-dessous : recette de la simulation et trajet Dijkstra' : 'Figures 1 and 2 below: simulation acceptance test and Dijkstra route'],
        ['doc', fr ? `${docBilan} : tableau MoSCoW des fonctionnalités réalisées et difficultés techniques` : `${docBilan}: MoSCoW table of delivered features and technical difficulties`],
      ],
      excerpts: [code.dijkstra, code.client, code.insert],
      figures: [figures.graphe, figures.dijkstra],
    },
    {
      key: 'c1',
      code: 'C1',
      title: fr ? 'Administrer les réseaux et l\'Internet' : 'Administer networks and the Internet',
      level: fr ? 'Niveau 2 : Administrer un réseau' : 'Level 2: Administer a network',
      context: fr
        ? `<p>Situation : <strong>organisation d'un travail technique en binôme</strong> pendant dix semaines, sur un dépôt Git commun que j'ai créé et administré. D'après le planning, mon binôme prenait en charge le cahier des charges, la base MariaDB, la VM et une partie de la documentation. Je m'occupais du dépôt, du graphe, de l'interface, des algorithmes, des tests et de l'intégration.</p>`
        : `<p>Situation: <strong>organising technical work in a pair</strong> over ten weeks, around a shared Git repository that I created and administered. The schedule split the roles: my teammate had the specification, the MariaDB database, the VM and part of the documentation; I had the repository, the graph, the interface, the algorithms, testing and integration.</p>`,
      acs: [
        {
          code: 'AC21.06',
          text: 'Travailler en équipe pour développer ses compétences professionnelles',
          en: 'Work as a team to develop professional skills',
          why: fr
            ? 'C\'est le seul AC de cette compétence que cible la fiche de la SAÉ 3.02. Il correspond à mon rôle d\'intégrateur. Je gardais le dépôt propre, j\'intégrais le travail de mon binôme et je suivais le planning commun.'
            : 'It is the only AC of this skill targeted by the SAÉ 3.02 sheet. It matches my integrator role: keeping the repository clean, integrating my teammate’s work and following a shared schedule.',
        },
      ],
      reflection: fr
        ? `<p><strong>Ce que j'ai fait.</strong> J'ai créé le dépôt, puis ajouté un <code>.gitignore</code> pour sortir les fichiers de configuration de l'IDE, versionnés par erreur. J'ai fait la plupart des commits du projet, avec des messages datés qui rendent l'historique lisible. Le 26 octobre, mon binôme a déposé ses fichiers d'interface et de carte par l'interface web de GitHub. Ce dépôt remplaçait d'un coup une grande partie d'<code>interface.py</code> (1 130 lignes supprimées). Je l'ai intégré, puis j'ai isolé la partie carte dans le commit suivant. Pour la réécriture finale, nous avons ouvert une branche séparée, <code>simplification</code>, afin de pouvoir revenir en arrière.</p>
           <p><strong>Difficultés rencontrées.</strong></p>
           <ul class="reflect-list">
             <li><strong>Répartition prévue et réelle.</strong> Le planning confiait la base de données à mon binôme. L'historique Git montre pourtant que j'ai écrit les commits de déploiement de la base. Nous n'avons jamais mis le planning à jour.</li>
             <li><strong>Intégration tardive.</strong> Un gros bloc de code déposé d'un coup, sans branche ni relecture, cache les régressions. Il faut alors tout retester en fin de projet.</li>
           </ul>
           <p><strong>Ce que j'ai appris.</strong> J'intègre et je teste maintenant au fil de l'eau. Je passe par une branche et une relecture avant de fusionner, et je revois la répartition des tâches à chaque jalon. Côté charge, le bilan compte 45 heures chacun, comme prévu.</p>`
        : `<p><strong>What I did.</strong> I created the repository, then added a <code>.gitignore</code> to remove the IDE configuration files that had been committed. Most of the project’s commits are mine, with dated messages that keep the history readable. On 26 October my teammate uploaded the interface and map files straight through the GitHub web interface: that upload replaced a large part of <code>interface.py</code> in one go (1,130 lines deleted). I integrated it and isolated the map feature in the next commit. For the final rewrite we used a separate branch, <code>simplification</code>, to keep a way back.</p>
           <p><strong>Difficulties.</strong></p>
           <ul class="reflect-list">
             <li><strong>Planned vs actual split.</strong> The schedule gave the database to my teammate, but the Git history shows I wrote the database deployment commits. We never adjusted the schedule along the way.</li>
             <li><strong>Late integration.</strong> Uploading large blocks of code at once, without a branch or a review, makes regressions hard to spot and forces a full retest at the end.</li>
           </ul>
           <p><strong>What I learned.</strong> Integrate and test continuously rather than at the end, use branches and a review before merging, and revisit the task split at every milestone. According to the review, the actual workload (45 hours each) matched the estimate.</p>`,
      traces: [
        ['commit', fr ? `${c('817bae6')} Création du dépôt (09/09/2026)` : `${c('817bae6')} Repository created (09/09/2026)`],
        ['commit', fr ? `${c('a23e481')} Ajout du <code>.gitignore</code> et retrait des fichiers de l'IDE (13/09/2026)` : `${c('a23e481')} <code>.gitignore</code> added, IDE files removed (13/09/2026)`],
        ['commit', fr ? `${c('aa5133a')} Intégration du travail de mon binôme et isolement de la carte (27/10/2026)` : `${c('aa5133a')} Teammate’s work integrated, map isolated (27/10/2026)`],
        ['commit', `${sae302Link(`${SAE302_REPO}/tree/simplification`, fr ? 'Branche <code>simplification</code>' : '<code>simplification</code> branch')} ${fr ? 'et' : 'and'} ${sae302Link(`${SAE302_REPO}/commits/main`, fr ? 'historique complet des commits' : 'full commit history')}`],
        ['doc', fr ? `${docBilan}, page 2 « Retour sur l'organisation » et page 4 « Comparatif prévu et réel »` : `${docBilan}, page 2 “Retour sur l'organisation” and page 4 “Comparatif prévu et réel”`],
      ],
      excerpts: [],
      figures: [],
    },
    {
      key: 'c2',
      code: 'C2',
      title: fr ? 'Connecter les entreprises et les usagers' : 'Connect businesses and users',
      level: fr ? 'Niveau 2 : Maîtriser les différentes composantes des solutions de connexion des entreprises et des usagers' : 'Level 2: Master the components of business and user connection solutions',
      context: fr
        ? `<p>Situation : <strong>dialogue avec le cahier des charges</strong>, qui tient ici le rôle du client. Mon binôme l'a rédigé. Il classe onze fonctionnalités selon la méthode MoSCoW (Must, Should, Could, Won't). En fin de projet, nous avons comparé le résultat à ce document, fonctionnalité par fonctionnalité, dans le bilan.</p>`
        : `<p>Situation: <strong>working against the specification</strong>, which plays the client’s role here. Written by my teammate, it ranks eleven features with the MoSCoW method (Must, Should, Could, Won't). At the end of the project we checked the result against it, feature by feature, in the project review.</p>`,
      acs: [
        {
          code: 'AC22.05',
          text: 'Capacité à questionner un cahier des charges RT',
          en: 'Ability to question an R&T specification',
          why: fr
            ? 'C\'est l\'AC de cette compétence que cible la fiche de la SAÉ 3.02. Questionner un cahier des charges veut dire vérifier ce qu\'il demande vraiment, repérer les écarts et trancher.'
            : 'It is the AC of this skill targeted by the SAÉ 3.02 sheet. Questioning the specification means checking what it really asks for, spotting the gaps and deciding what to do about them.',
        },
      ],
      reflection: fr
        ? `<p><strong>Ce que nous avons fait.</strong> Sur onze fonctionnalités, huit sont réalisées (une avec extension, deux avec modification). Une ne l'est pas : l'« anticipation des zones de trafic dense ». Les deux dernières sont hors périmètre (Won't). Nous avons relevé deux écarts de conformité. Le premier touchait le connecteur de base de données. Le second touchait l'architecture : interface sous Windows et serveur dans la VM, au lieu d'une application locale. Nous avons aligné le connecteur et rendu l'exécution locale possible par défaut. Nous avions aussi ajouté un fond de carte que personne ne demandait, retiré à la fin.</p>
           <p><strong>Analyse critique.</strong> Nous avons questionné le cahier des charges trop tard. Ces écarts auraient dû apparaître à chaque jalon, pas dans le bilan final. La carte a pris du temps sans répondre à aucun besoin. Pour être précis sur les rôles : mon binôme a rédigé le cahier des charges, nous avons fait l'analyse de conformité à deux, et j'ai retiré la carte.</p>
           <p><strong>Ce que j'ai appris.</strong> Relire le cahier des charges à chaque jalon. Faire valider un écart avant de le coder. Tenir le périmètre prévu avant d'ajouter quoi que ce soit.</p>`
        : `<p><strong>What we did.</strong> Of the eleven features, eight are delivered (one with an extension and two with changes), one is not (“anticipate dense traffic areas”) and two are out of scope (Won't). We found two compliance gaps: the database connector, and the architecture (interface on Windows and server in the VM, instead of a local application). We fixed them by aligning the connector and making local execution possible by default. We had also added an unrequested feature, a background map, which we eventually removed.</p>
           <p><strong>Critical review.</strong> We questioned the specification too late: these gaps should have surfaced at every milestone, not in the final review. The map took time without meeting any stated need. Writing the specification was my teammate’s work; we did the compliance analysis together in the review, and I removed the map.</p>
           <p><strong>What I learned.</strong> Re-read the specification at every milestone, get a deviation approved before building it, and protect the agreed scope before adding features.</p>`,
      traces: [
        ['doc', fr ? `${docBilan}, page 1 : tableau MoSCoW et statut de chaque fonctionnalité ; page 4 : analyse des écarts` : `${docBilan}, page 1: MoSCoW table and status of each feature; page 4: gap analysis`],
        ['commit', fr ? `${c('ba6da13')} Corrections des feux et retrait de la cartographie (15/11/2026, réalisé avec l'IA, voir l'${docIa})` : `${c('ba6da13')} Traffic-light fixes and map removal (15/11/2026, done with AI, see the ${docIa})`],
        ['doc', `${sae302Link(`${SAE302_REPO}#dépendances-et-limitations-connues`, fr ? 'README du dépôt, section « Dépendances et limitations connues »' : 'Repository README, “Dépendances et limitations connues” section')}`],
      ],
      excerpts: [],
      figures: [],
    },
  ];

  return {
    tag: T.tag,
    title: T.title,
    lead: T.lead,
    meta: T.meta,
    navLabel: T.navLabel,
    steps: T.steps,
    whyLabel: T.why,
    traceTypes: T.tracesTypes,
    sheets,
    badges: ['Python', 'PyQt6', 'Dijkstra', 'TCP', 'Threads', 'JSON', 'MariaDB', 'Debian', 'Git'],
    images: [],
  };
}

function renderSae302Sheets(data) {
  const meta = data.meta
    .map(([label, value]) => `<div><dt>${escapeHTML(label)}</dt><dd>${value}</dd></div>`)
    .join('');

  const nav = data.sheets
    .map(sheet => `<button type="button" data-sheet-target="sheet-${sheet.key}"><strong>${escapeHTML(sheet.code)}</strong>${escapeHTML(sheet.title)}</button>`)
    .join('');

  const step = (index, body) => `
    <div class="sheet-step">
      <h4><span class="step-num" aria-hidden="true">${index + 1}</span>${escapeHTML(data.steps[index])}</h4>
      ${body}
    </div>`;

  const sheets = data.sheets.map(sheet => {
    const acs = sheet.acs.map(ac => `
      <li class="ac-item">
        <p class="ac-quote"><span class="ac-code">${escapeHTML(ac.code)} |</span>« ${escapeHTML(ac.text)} »${currentLang === 'en' ? `<span class="ac-quote-en" lang="en">${escapeHTML(ac.en)}</span>` : ''}</p>
        <p><strong>${escapeHTML(data.whyLabel)}</strong> ${ac.why}</p>
      </li>`).join('');

    const traces = sheet.traces.map(([type, html]) => `
      <li><span class="trace-type trace-type--${type}">${escapeHTML(data.traceTypes[type])}</span><span>${html}</span></li>`).join('');

    const code = sheet.excerpts.map(item => `
      <figure class="code-excerpt">
        <pre><code class="language-python">${escapeHTML(item.code)}</code></pre>
        <figcaption>${item.caption}</figcaption>
      </figure>`).join('');

    const figures = sheet.figures.map(fig => `
      <figure class="trace-figure${fig.narrow ? ' trace-figure--narrow' : ''}">
        <a href="${fig.src}" target="_blank" rel="noopener noreferrer"><img src="${fig.src}" alt="${escapeHTML(fig.alt)}" loading="lazy"></a>
        <figcaption>${fig.caption}</figcaption>
      </figure>`).join('');

    return `
      <section class="comp-sheet" id="sheet-${sheet.key}" aria-labelledby="sheet-${sheet.key}-title">
        <header class="comp-sheet-header">
          <span class="comp-code" aria-hidden="true">${escapeHTML(sheet.code)}</span>
          <div>
            <h3 id="sheet-${sheet.key}-title">${escapeHTML(sheet.code)} · ${escapeHTML(sheet.title)}</h3>
            <p class="comp-level">${escapeHTML(sheet.level)}</p>
          </div>
        </header>
        ${step(0, sheet.context)}
        ${step(1, `<ul class="ac-list">${acs}</ul>`)}
        ${step(2, sheet.reflection)}
        ${step(3, `<ul class="trace-list">${traces}</ul>${figures}${code}`)}
      </section>`;
  }).join('');

  return `
    <p class="sheet-lead">${escapeHTML(data.lead)}</p>
    <dl class="sheet-meta">${meta}</dl>
    <nav class="sheet-nav" aria-label="${escapeHTML(data.navLabel)}">${nav}</nav>
    ${sheets}`;
}

const projectModals = {
  fr: {
    sae101: {
      tag: 'Projet 1.01',
      title: 'Sensibilisation à l\'hygiène informatique et à la cybersécurité',
      context: 'Pour ce projet on devait présenter un sujet lié à la cybersécurité. Mon groupe a choisi le cheval de Troie. On a préparé une vidéo et un PowerPoint pour expliquer comment ça fonctionne et comment s\'en protéger.',
      learned: 'J\'ai vraiment appris à vulgariser des trucs techniques. Expliquer comment un cheval de Troie se propage à quelqu\'un qui n\'est pas dans l\'info c\'est pas si simple. Ça m\'a aussi donné envie d\'en savoir plus sur la cybersécurité.',
      badges: ['Cybersécurité', 'Cheval de Troie', 'PowerPoint', 'Présentation orale'],
      proof: 'Présentation orale et support PowerPoint réalisés en groupe.',
      images: [],
    },
    sae105: {
      tag: 'Projet 1.05',
      title: 'Traiter des données',
      context: 'On devait développer un outil de reporting pour localiser et supprimer les gros fichiers d\'un disque. J\'ai fait un script PowerShell orchestrateur qui enchaîne 3 scripts Python. Le premier sert à choisir le répertoire avec une interface PyQt5, le deuxième analyse l\'arborescence avec pathlib et exporte les résultats en JSON, puis le troisième affiche un camembert interactif avec des cases à cocher pour sélectionner les fichiers à supprimer. La suppression se fait via un script PowerShell généré avec double confirmation.',
      learned: 'J\'ai appris à structurer un projet en plusieurs scripts qui communiquent entre eux. Utiliser pathlib pour parcourir des arborescences et trier par taille c\'était nouveau pour moi. L\'interface graphique avec PyQt5 et les graphiques PyQtChart c\'était aussi une vraie découverte.',
      badges: ['Python', 'PyQt5', 'PyQtChart', 'PowerShell', 'pathlib', 'JSON', 'Windows'],
      proof: 'Sujet du projet disponible ci-dessous.',
      images: ['Doc/SAE%201.05/Sujet%20SAE%20105.pdf'],
    },
    sae104: {
      tag: 'Projet 1.04',
      title: 'Se présenter sur internet',
      context: 'On devait créer un site web multi-pages pour présenter son CV en ligne. J\'ai conçu plusieurs pages (accueil, formation, diplômes, expériences) avec un seul fichier CSS partagé. La section compétences est en Flexbox 3 colonnes avec les compétences RT, techniques et humaines. Le site est responsive avec des media queries et a été hébergé sur codepen.io.',
      learned: 'C\'est avec ce projet que j\'ai vraiment appris à structurer un site HTML/CSS. Gérer un CSS partagé sur plusieurs pages et faire de la navigation avec des ancres c\'était une vraie découverte. Rendre le site responsive m\'a aussi appris à penser le design pour différentes tailles d\'écran.',
      badges: ['HTML5', 'CSS3', 'Flexbox', 'Media Queries', 'Ancres HTML', 'Codepen'],
      proof: 'Sujet du projet disponible ci-dessous.',
      images: ['Doc/SAE%201.04/Sujet%20SAE%20104.pdf'],
    },
    sae102: {
      tag: 'Projet 1.02',
      title: 'S\'initier aux réseaux informatiques',
      context: 'On devait simuler le réseau d\'une succursale fictive de l\'entreprise RTC sous EVE-NG. J\'ai défini 4 VLANs (Dire Util Serv Admi) et calculé le plan d\'adressage en VLSM. J\'ai ensuite configuré un commutateur Catalyst 2960 et un routeur Cisco 2800 en router-on-a-stick pour le routage inter-VLAN. J\'ai aussi migré le service DHCP sur un serveur Linux Ubuntu avec ip helper-address et déployé un second commutateur avec VTP v2.',
      learned: 'C\'est ce projet qui m\'a appris à concevoir un réseau de zéro. Le calcul VLSM c\'était casse-tête au début mais dès que j\'ai compris c\'était logique. Voir les trames 802.1Q taguées dans Wireshark et suivre un échange DHCP Discover/Offer/Request/Ack ça rendait tout beaucoup plus concret.',
      badges: ['EVE-NG', 'Cisco IOS', 'VLAN 802.1Q', 'VLSM', 'VTP v2', 'DHCP Linux', 'IP Helper', 'Wireshark'],
      proof: 'Cahier des charges et sujet du projet disponibles ci-dessous.',
      images: ['Doc/SAE%201.02/SAE1.02_CahierDesCharges.pdf', 'Doc/SAE%201.02/SAE1.02.2024-1.pdf'],
    },
    sae103: {
      tag: 'Projet 1.03',
      title: 'Découvrir un dispositif de transmission',
      context: 'Ce projet portait sur l\'analyse d\'une couverture WiFi réelle. Nous avons mesuré le réseau UHA au 1er étage et au rez-de-chaussée du bâtiment C, puis dans la bibliothèque universitaire. Les mesures ont permis d\'identifier les zones de bonne couverture proches des points d\'accès, les zones moyennes encore utilisables et les zones faibles ou inexistantes, notamment dans les halls et certaines parties plus éloignées des bornes. Nous avons aussi comparé deux réseaux de test. GrA_802.11a en 5 GHz avait une portée très limitée autour de la borne, tandis que GrA_802.11g en 2.4 GHz était mieux reçu dans la salle et les salles voisines.',
      learned: 'J\'ai appris à interpréter une carte de couverture radio, à relier la puissance du signal à la position des points d\'accès et à comprendre l\'impact concret de la fréquence utilisée. La comparaison entre 2.4 GHz et 5 GHz m\'a surtout montré que le débit théorique ne suffit pas, car la portée, les obstacles et l\'architecture du bâtiment changent fortement le résultat.',
      badges: ['WiFi', '802.11a', '802.11g', '2.4 GHz', '5 GHz', 'Couverture radio', 'Mesures terrain'],
      proof: 'Sujet du projet et captures de couverture disponibles ci-dessous.',
      images: [
        'Doc/SAE%201.03/SAE%20103%20D%C3%A9couvrir%20un%20dispositif%20de%20transmission.pdf',
        'Doc/SAE%201.03/%7BE6920BF2-3E69-4124-98FF-8E311A3AC617%7D.png',
        'Doc/SAE%201.03/%7B1182A6A0-7FAC-4D97-9D71-E57573D02D87%7D.png',
        'Doc/SAE%201.03/%7B3C33D9B9-3060-46E3-AAC8-50EE9D02706D%7D.png',
        'Doc/SAE%201.03/%7BDE945F8C-7685-4DDE-9786-8869DBF3A9CC%7D.png',
        'Doc/SAE%201.03/%7BA472FC83-4E18-459C-85F5-4E31405BCB1B%7D.png',
      ],
    },
    sae202: {
      tag: 'Projet 2.02',
      title: 'Web Radio ESP32',
      context: 'Projet progressif en 10 parties pour concevoir une radio internet complète. En partant d\'un exemple basique, j\'ai ajouté le contrôle du volume, de la tonalité et de la spatialisation depuis le clavier (registres SPI du VS1053), puis la gestion WiFi dynamique via WiFiManager, puis la lecture de flux avec la librairie ESP32_VS1053_Stream. La partie finale utilise le protocole MQTT et l\'app Android IoT MQTT Panel pour tout contrôler à distance depuis un téléphone.',
      learned: 'Ce projet m\'a surtout marqué par sa partie technique bas niveau. Lire les datasheets du VS1053 pour comprendre les registres SPI et implémenter la spatialisation à la main c\'était vraiment formateur. Apprendre MQTT et faire communiquer un téléphone Android avec l\'ESP32 en temps réel m\'a ouvert sur l\'IoT de façon concrète.',
      badges: ['ESP32 HUZZAH32', 'VS1053', 'Arduino C', 'WiFiManager', 'ESP32_VS1053_Stream', 'MQTT', 'PubSubClient', 'IoT MQTT Panel', 'SPI'],
      proof: 'Code source sur <a href="https://github.com/QuantumCommit7/Radio_ESP32" target="_blank" rel="noopener" class="modal-proof-link">github.com/QuantumCommit7/Radio_ESP32</a> - sujet du projet ci-dessous.',
      images: ['Doc/SAE%202.02/SAE202-Web_Radio-1.pdf'],
    },
    sae203: {
      tag: 'Projet 2.03',
      title: 'Mettre en place une solution informatique pour l’entreprise',
      context: 'Ce projet consistait à développer en groupe une application web Django simulant la gestion d\'un drive de supermarché. L\'application s\'organise autour de cinq entités liées en base de données, les catégories, les produits, les clients, les commandes et les lignes de commande. Elle propose un tableau de bord avec compteurs, un CRUD complet pour les données principales, une fiche client avec historique des commandes, et une page de détail commande où l\'on peut ajouter des produits, modifier les quantités, retirer des lignes et calculer automatiquement les totaux.',
      tasks: 'Personnellement, je me suis occupé de la base SQL du projet en définissant les tables, les relations entre catégories, produits, clients, commandes et lignes de commande, les clés étrangères et les données de test. J\'ai aussi participé au débogage Python côté Django, notamment pour vérifier que les vues, les routes, les calculs de commande et l\'accès aux données fonctionnaient correctement.',
      learned: 'Ce projet m\'a fait progresser sur la modélisation d\'une base de données relationnelle et sur le lien entre SQL et Django. Le débogage Python m\'a aussi appris à lire les erreurs, remonter à leur cause, vérifier les échanges entre modèles, vues et templates, puis tester les corrections dans une application complète. Ce projet représente bien ma progression parce qu\'il réunit base de données, développement web, débogage, tests et organisation d\'un dépôt commun.',
      englishSummary: 'SAE 2.03 was a group project focused on building a Django web application for supermarket Drive management. My personal contribution was mainly the SQL database structure and Python debugging. This project helped me improve my database modelling skills and understand how Django connects models, views, templates and real data.',
      badges: ['Django', 'Python', 'Débogage Python', 'SQL', 'MariaDB', 'SQLite', 'CRUD', 'API JSON', 'JavaScript', 'Apache', 'Linux VM', 'Tests Django'],
      proof: 'Dépôt GitHub du projet <a href="https://github.com/glufy100/SAE203" target="_blank" rel="noopener" class="modal-proof-link">Voir le dépôt GitHub</a><br><strong>Preuves principales</strong> schéma SQL dans <code>database.sql</code>, modèles dans <code>drive/models.py</code>, vues Python dans <code>drive/views.py</code>, tests Django dans <code>drive/tests.py</code>, Gantt et procédure de déploiement ci-dessous.',
      images: ['Doc/SAE%202.03/Gantt_SAE203_v8%281%29.xlsx', 'Doc/SAE%202.03/Fiche_Procedure_SAE203.docx'],
    },
    saegns3: {
      tag: 'Projet 2.01',
      title: 'Construire un réseau',
      context: 'On devait construire de zéro un réseau d\'entreprise complet sous GNS3. J\'ai configuré 3 VLANs (administration 100, développeurs 200, administrateurs 300) avec du routage inter-VLAN sur le commutateur fédérateur et du load balancing Spanning-Tree sur 3 liens. L\'adressage est en VLSM sur le réseau 192.168.64.0/20. J\'ai aussi déployé un serveur DHCP, un serveur FTP avec accès anonyme et utilisateurs, deux serveurs Apache avec synchronisation rsync, et mis en place des ACL sur les routeurs et le port-security sur les commutateurs.',
      learned: 'C\'est un projet très complet du semestre 2. Tout mettre en place en même temps (réseau, DHCP, FTP, Web, ACL) m\'a forcé à avoir une vision globale d\'une infrastructure. La partie sécurité avec les ACL et le port-security m\'a vraiment montré concrètement comment protéger un réseau.',
      badges: ['GNS3', 'Cisco IOS', 'VLAN 802.1Q', 'Spanning-Tree', 'RIPv2', 'DHCP', 'FTP', 'Apache', 'rsync', 'ACL', 'port-security', 'VLSM'],
      proof: 'Sujet du projet 2.01 et capture de la topologie disponibles ci-dessous.',
      images: ['Doc/SAE%202.01/Capture%20d%27%C3%A9cran%202026-06-09%20105413.png', 'Doc/SAE%202.01/sujet-SAE2.01.pdf'],
    },
    sae302: buildSae302('fr'),
  },
  en: {
    sae101: {
      tag: 'Project 1.01',
      title: 'IT Hygiene and Cybersecurity Awareness',
      context: 'For this project we had to give a presentation on a cybersecurity topic. My group chose Trojan horses. We made a video and a PowerPoint to explain how they work and how to protect against them.',
      learned: 'I really learned how to explain technical stuff in plain language. Breaking down how a Trojan spreads to someone outside IT is actually pretty tricky. It also made me want to dig deeper into cybersecurity.',
      badges: ['Cybersecurity', 'Trojan Horse', 'PowerPoint', 'Oral presentation'],
      proof: 'Oral presentation and PowerPoint slides produced as a group.',
      images: [],
    },
    sae105: {
      tag: 'Project 1.05',
      title: 'Data processing',
      context: 'We had to build a reporting tool to locate and remove large files on a disk. I made a PowerShell orchestrator that chains 3 Python scripts. The first handles a GUI directory picker via PyQt5, the second performs recursive tree analysis with pathlib and JSON export, and the third displays an interactive pie chart with per-file checkboxes to select files for deletion. Deletion is done via a generated PowerShell script with double confirmation.',
      learned: 'I learned how to structure a project across multiple scripts that communicate with each other. Using pathlib to walk directory trees and sort by size was new to me. Building a GUI with PyQt5 and pie charts with PyQtChart was also a real discovery.',
      badges: ['Python', 'PyQt5', 'PyQtChart', 'PowerShell', 'pathlib', 'JSON', 'Windows'],
      proof: 'Project brief available below.',
      images: ['Doc/SAE%201.05/Sujet%20SAE%20105.pdf'],
    },
    sae104: {
      tag: 'Project 1.04',
      title: 'Presenting yourself online',
      context: 'We had to build a multi-page website to present our CV online. I designed several pages (home, education, qualifications, experience) with one shared CSS file. The skills section uses a 3-column Flexbox layout for RT, technical and interpersonal skills. The site is responsive with media queries and was hosted on codepen.io.',
      learned: 'This project is where I really learned to structure an HTML/CSS site. Managing a shared stylesheet across multiple pages and navigating with HTML anchors was all new to me. Making it responsive also taught me to think about design across different screen sizes.',
      badges: ['HTML5', 'CSS3', 'Flexbox', 'Media Queries', 'HTML Anchors', 'Codepen'],
      proof: 'Project brief available below.',
      images: ['Doc/SAE%201.04/Sujet%20SAE%20104.pdf'],
    },
    sae102: {
      tag: 'Project 1.02',
      title: 'Local Network Deployment',
      context: 'We had to simulate the network of a fictitious RTC company branch in EVE-NG. I defined 4 VLANs (Dire Util Serv Admi) and calculated the addressing plan using VLSM. I then configured a Catalyst 2960 switch and a Cisco 2800 router in router-on-a-stick mode for inter-VLAN routing. I also migrated the DHCP service to a Linux Ubuntu server with ip helper-address and deployed a second switch with VTP v2.',
      learned: 'This is the project that really taught me to design a network from scratch. VLSM calculations were confusing at first but once it clicked it made sense. Watching tagged 802.1Q frames in Wireshark and tracing a full DHCP Discover/Offer/Request/Ack exchange made everything much more concrete.',
      badges: ['EVE-NG', 'Cisco IOS', 'VLAN 802.1Q', 'VLSM', 'VTP v2', 'Linux DHCP', 'IP Helper', 'Wireshark'],
      proof: 'Project specification and brief available below.',
      images: ['Doc/SAE%201.02/SAE1.02_CahierDesCharges.pdf', 'Doc/SAE%201.02/SAE1.02.2024-1.pdf'],
    },
    sae103: {
      tag: 'Project 1.03',
      title: 'Discovering a transmission system',
      context: 'This project focused on analysing real WiFi coverage. We measured the UHA network on the first floor and ground floor of building C, then in the university library. The measurements helped identify strong coverage areas near access points, medium but usable areas, and weak or unavailable areas, especially in halls and zones farther away from the APs. We also compared two test networks. GrA_802.11a on 5 GHz had very limited range around the access point, while GrA_802.11g on 2.4 GHz reached the room and nearby rooms more effectively.',
      learned: 'I learned how to interpret a radio coverage map, connect signal strength with access point placement and understand the practical impact of frequency bands. The 2.4 GHz and 5 GHz comparison especially showed me that theoretical throughput is not enough, because range, obstacles and building layout strongly affect the final result.',
      badges: ['WiFi', '802.11a', '802.11g', '2.4 GHz', '5 GHz', 'Radio coverage', 'Field measurements'],
      proof: 'Project brief and coverage screenshots available below.',
      images: [
        'Doc/SAE%201.03/SAE%20103%20D%C3%A9couvrir%20un%20dispositif%20de%20transmission.pdf',
        'Doc/SAE%201.03/%7BE6920BF2-3E69-4124-98FF-8E311A3AC617%7D.png',
        'Doc/SAE%201.03/%7B1182A6A0-7FAC-4D97-9D71-E57573D02D87%7D.png',
        'Doc/SAE%201.03/%7B3C33D9B9-3060-46E3-AAC8-50EE9D02706D%7D.png',
        'Doc/SAE%201.03/%7BDE945F8C-7685-4DDE-9786-8869DBF3A9CC%7D.png',
        'Doc/SAE%201.03/%7BA472FC83-4E18-459C-85F5-4E31405BCB1B%7D.png',
      ],
    },
    sae202: {
      tag: 'Project 2.02',
      title: 'ESP32 Web Radio',
      context: 'A 10-part progressive project to build a complete internet radio. Starting from a basic example, I added keyboard controls for volume, tone and spatialisation (VS1053 SPI registers), then dynamic WiFi management via WiFiManager, then stream playback with the ESP32_VS1053_Stream library. The final part uses MQTT and the IoT MQTT Panel Android app to control everything remotely from a phone.',
      learned: 'This project stood out mainly for its low-level technical work. Reading the VS1053 datasheet to understand the SPI registers and implementing spatialisation by hand was genuinely educational. Learning MQTT and getting an Android phone talking to the ESP32 in real time gave me a real hands-on introduction to IoT.',
      badges: ['ESP32 HUZZAH32', 'VS1053', 'Arduino C', 'WiFiManager', 'ESP32_VS1053_Stream', 'MQTT', 'PubSubClient', 'IoT MQTT Panel', 'SPI'],
      proof: 'Source code at <a href="https://github.com/QuantumCommit7/Radio_ESP32" target="_blank" rel="noopener" class="modal-proof-link">github.com/QuantumCommit7/Radio_ESP32</a> - project brief below.',
      images: ['Doc/SAE%202.02/SAE202-Web_Radio-1.pdf'],
    },
    sae203: {
      tag: 'Project 2.03',
      title: 'Deploy an IT solution for a company',
      context: 'This group project consisted of building a Django web application that simulates supermarket Drive management. The application is structured around five linked database entities, which are categories, products, customers, orders and order lines. It includes a dashboard with counters, full CRUD for the main data, a customer detail page with order history, and an order detail page where products can be added, quantities edited, lines removed and totals calculated automatically.',
      tasks: 'My personal work focused mainly on the SQL database by defining the tables, the relationships between categories, products, customers, orders and order lines, foreign keys and test data. I also took part in Python debugging on the Django side, checking that views, routes, order calculations and data access behaved correctly.',
      learned: 'This project helped me improve my relational database modelling and understand the link between SQL and Django. Python debugging also taught me to read errors, trace them back to their cause, check the interactions between models, views and templates, and test fixes inside a complete application. This project represents my progress well because it combines databases, web development, debugging, tests and shared repository organisation.',
      englishSummary: 'SAE 2.03 was a group project focused on building a Django web application for supermarket Drive management. My personal contribution was mainly the SQL database structure and Python debugging. This project helped me improve my database modelling skills and understand how Django connects models, views, templates and real data.',
      badges: ['Django', 'Python', 'Python debugging', 'SQL', 'MariaDB', 'SQLite', 'CRUD', 'JSON API', 'JavaScript', 'Apache', 'Linux VM', 'Django tests'],
      proof: 'Project GitHub repository <a href="https://github.com/glufy100/SAE203" target="_blank" rel="noopener" class="modal-proof-link">Open the GitHub repository</a><br><strong>Main evidence</strong> SQL schema in <code>database.sql</code>, models in <code>drive/models.py</code>, Python views in <code>drive/views.py</code>, Django tests in <code>drive/tests.py</code>, the Gantt chart and deployment procedure below.',
      images: ['Doc/SAE%202.03/Gantt_SAE203_v8%281%29.xlsx', 'Doc/SAE%202.03/Fiche_Procedure_SAE203.docx'],
    },
    saegns3: {
      tag: 'Project 2.01',
      title: 'Build a network',
      context: 'We had to build a complete enterprise network from scratch in GNS3. I configured 3 VLANs (administration 100, developers 200, administrators 300) with inter-VLAN routing on the core switch and Spanning-Tree load balancing across 3 links. Addressing is VLSM over the 192.168.64.0/20 network. I also deployed a DHCP server, an FTP server with anonymous access and named users, two Apache servers with rsync synchronisation, and set up ACLs on the routers and port-security on the switches.',
      learned: 'This was a very complete project from semester 2. Configuring everything at once (network, DHCP, FTP, Web, ACLs) forced me to think about infrastructure as a whole. The security part with ACLs and port-security really showed me in a concrete way how to protect a network.',
      badges: ['GNS3', 'Cisco IOS', 'VLAN 802.1Q', 'Spanning-Tree', 'RIPv2', 'DHCP', 'FTP', 'Apache', 'rsync', 'ACL', 'port-security', 'VLSM'],
      proof: 'Project 2.01 brief and topology screenshot available below.',
      images: ['Doc/SAE%202.01/Capture%20d%27%C3%A9cran%202026-06-09%20105413.png', 'Doc/SAE%202.01/sujet-SAE2.01.pdf'],
    },
    sae302: buildSae302('en'),
  },
};

const skillModals = {
  fr: {
    c1: {
      tag: 'Compétence C1',
      title: 'Administrer les réseaux et l\'Internet',
      context: 'Niveau BUT 1 pour assister l\'administrateur réseau.',
      learned: 'Configurer les fonctions de base d\'un réseau local, comprendre les systèmes numériques et identifier les dysfonctionnements d\'un réseau local.',
      badges: ['TCP/IP', 'VLAN', 'Adressage IP', 'Cisco IOS', 'Wireshark', 'Linux'],
      note: 'Les coefficients affichés correspondent à cette année de formation et peuvent changer d\'une année à l\'autre.',
      semesters: [
        {
          title: 'Semestre 1',
          items: [
            ['R1.01', 'Initiation aux réseaux locaux', 13],
            ['R1.02', 'Principes et architecture des réseaux', 12],
            ['R1.03', 'Réseaux locaux et équipements actifs', 7],
            ['R1.04', 'Fondamentaux des systèmes électroniques', 8],
            ['R1.06', 'Architecture des systèmes numériques et informatiques', 5],
            ['R1.08', 'Bases des systèmes d\'exploitation', 6],
            ['R1.10', 'Anglais de communication et initiation au vocabulaire technique', 5],
            ['R1.11', 'Expression-Culture-Communication Professionnelles 1', 4],
            ['R1.12', 'PPP pour connaître son champ d\'activité', 2],
            ['R1.13', 'Mathématiques du signal', 5],
            ['R1.14', 'Mathématiques des transmissions', 5],
            ['SAÉ1.01', 'Sensibilisation à l\'hygiène informatique et à la cybersécurité', 10],
            ['SAÉ1.02', 'S\'initier aux réseaux informatiques', 31],
          ],
        },
        {
          title: 'Semestre 2',
          items: [
            ['R2.01', 'Technologie de l\'Internet', 15],
            ['R2.02', 'Administration système et fondamentaux de la virtualisation', 10],
            ['R2.03', 'Bases des services réseaux', 13],
            ['R2.04', 'Initiation à la téléphonie d\'entreprise', 7],
            ['R2.05', 'Signaux et Systèmes pour les transmissions', 5],
            ['R2.06', 'Numérisation de l\'information', 3],
            ['R2.07', 'Sources de données', 1],
            ['R2.09', 'Initiation au développement Web', 3],
            ['R2.10', 'Anglais de communication et développement de l\'anglais technique', 12],
            ['R2.11', 'Expression-Culture-Communication Professionnelles 2', 6],
            ['R2.12', 'PPP pour formaliser son projet', 2],
            ['R2.13', 'Mathématiques des systèmes numériques', 3],
            ['R2.14', 'Analyse mathématique des signaux', 4],
            ['SAÉ2.01', 'Construire un réseau informatique pour une petite structure', 20],
            ['SAÉ2.04', 'Projet intégratif de S2', 17],
            ['SAÉ2.05', 'Portfolio', 2],
          ],
        },
      ],
    },
    c2: {
      tag: 'Compétence C2',
      title: 'Connecter les entreprises et les usagers',
      context: 'Niveau BUT 1 pour découvrir les transmissions et la ToIP.',
      learned: 'Mesurer et analyser des signaux, caractériser des systèmes de transmission élémentaires et adapter son discours selon l\'interlocuteur.',
      badges: ['WiFi', '802.11', '2.4 GHz / 5 GHz', 'Mesures radio', 'ToIP'],
      note: 'Les coefficients affichés correspondent à cette année de formation et peuvent changer d\'une année à l\'autre.',
      semesters: [
        {
          title: 'Semestre 1',
          items: [
            ['R1.01', 'Initiation aux réseaux locaux', 4],
            ['R1.03', 'Réseaux locaux et équipements actifs', 2],
            ['R1.04', 'Fondamentaux des systèmes électroniques', 8],
            ['R1.05', 'Supports de transmission pour les réseaux locaux', 6],
            ['R1.10', 'Anglais de communication et initiation au vocabulaire technique', 5],
            ['R1.11', 'Expression-Culture-Communication Professionnelles 1', 5],
            ['R1.12', 'PPP pour connaître son champ d\'activité', 2],
            ['R1.13', 'Mathématiques du signal', 9],
            ['R1.14', 'Mathématiques des transmissions', 9],
            ['R1.15', 'Gestion de projet', 3],
            ['SAÉ1.03', 'Découvrir un dispositif de transmission', 36],
          ],
        },
        {
          title: 'Semestre 2',
          items: [
            ['R2.01', 'Technologie de l\'Internet', 5],
            ['R2.04', 'Initiation à la téléphonie d\'entreprise', 3],
            ['R2.05', 'Signaux et Systèmes pour les transmissions', 10],
            ['R2.06', 'Numérisation de l\'information', 7],
            ['R2.10', 'Anglais de communication et développement de l\'anglais technique', 4],
            ['R2.11', 'Expression-Culture-Communication Professionnelles 2', 4],
            ['R2.12', 'PPP pour formaliser son projet', 2],
            ['R2.13', 'Mathématiques des systèmes numériques', 3],
            ['R2.14', 'Analyse mathématique des signaux', 9],
            ['SAÉ2.02', 'Mesurer et caractériser un signal ou un système', 20],
            ['SAÉ2.04', 'Projet intégratif de S2', 15],
            ['SAÉ2.05', 'Portfolio', 2],
          ],
        },
      ],
    },
    c3: {
      tag: 'Compétence C3',
      title: 'Créer des outils et applications pour les R&T',
      context: 'Niveau BUT 1 pour s\'intégrer dans un service informatique.',
      learned: 'Lire, exécuter, corriger et modifier un programme, comprendre les technologies Web et choisir des mécanismes de gestion de données adaptés.',
      badges: ['Python', 'HTML/CSS', 'JavaScript', 'JSON', 'Git'],
      note: 'Les coefficients affichés correspondent à cette année de formation et peuvent changer d\'une année à l\'autre.',
      semesters: [
        {
          title: 'Semestre 1',
          items: [
            ['R1.01', 'Initiation aux réseaux locaux', 5],
            ['R1.03', 'Réseaux locaux et équipements actifs', 2],
            ['R1.06', 'Architecture des systèmes numériques et informatiques', 5],
            ['R1.07', 'Fondamentaux de la programmation', 19],
            ['R1.08', 'Bases des systèmes d\'exploitation', 6],
            ['R1.09', 'Introduction aux technologies Web', 4],
            ['R1.10', 'Anglais de communication et initiation au vocabulaire technique', 5],
            ['R1.11', 'Expression-Culture-Communication Professionnelles 1', 5],
            ['R1.12', 'PPP pour connaître son champ d\'activité', 2],
            ['R1.15', 'Gestion de projet', 3],
            ['SAÉ1.04', 'Se présenter sur Internet', 8],
            ['SAÉ1.05', 'Traiter des données', 35],
          ],
        },
        {
          title: 'Semestre 2',
          items: [
            ['R2.01', 'Technologie de l\'Internet', 5],
            ['R2.02', 'Administration système et fondamentaux de la virtualisation', 3],
            ['R2.04', 'Initiation à la téléphonie d\'entreprise', 3],
            ['R2.07', 'Sources de données', 7],
            ['R2.08', 'Analyse et traitement de données structurées', 7],
            ['R2.09', 'Initiation au développement Web', 8],
            ['R2.10', 'Anglais de communication et développement de l\'anglais technique', 4],
            ['R2.11', 'Expression-Culture-Communication Professionnelles 2', 4],
            ['R2.12', 'PPP pour formaliser son projet', 2],
            ['R2.13', 'Mathématiques des systèmes numériques', 6],
            ['SAÉ2.03', 'Mettre en place une solution informatique pour l\'entreprise', 25],
            ['SAÉ2.04', 'Projet intégratif de S2', 17],
            ['SAÉ2.05', 'Portfolio', 2],
          ],
        },
      ],
    },
  },
  en: {
    c1: {
      tag: 'Skill C1',
      title: 'Administer networks and the Internet',
      context: 'BUT 1 level for assisting the network administrator.',
      learned: 'Configure the basic functions of a local network, understand digital systems and identify local network malfunctions.',
      badges: ['TCP/IP', 'VLAN', 'IP addressing', 'Cisco IOS', 'Wireshark', 'Linux'],
      note: 'The displayed coefficients correspond to this academic year and may change from one year to another.',
      semesters: [
        {
          title: 'Semester 1',
          items: [
            ['R1.01', 'Introduction to local networks', 13],
            ['R1.02', 'Network principles and architecture', 12],
            ['R1.03', 'Local networks and active equipment', 7],
            ['R1.04', 'Fundamentals of electronic systems', 8],
            ['R1.06', 'Digital and computer system architecture', 5],
            ['R1.08', 'Operating system basics', 6],
            ['R1.10', 'English communication and technical vocabulary', 5],
            ['R1.11', 'Professional communication 1', 4],
            ['R1.12', 'PPP for understanding the professional field', 2],
            ['R1.13', 'Signal mathematics', 5],
            ['R1.14', 'Transmission mathematics', 5],
            ['SAÉ1.01', 'IT hygiene and cybersecurity awareness', 10],
            ['SAÉ1.02', 'Introduction to computer networks', 31],
          ],
        },
        {
          title: 'Semester 2',
          items: [
            ['R2.01', 'Internet technology', 15],
            ['R2.02', 'System administration and virtualization fundamentals', 10],
            ['R2.03', 'Network service basics', 13],
            ['R2.04', 'Introduction to enterprise telephony', 7],
            ['R2.05', 'Signals and systems for transmissions', 5],
            ['R2.06', 'Information digitization', 3],
            ['R2.07', 'Data sources', 1],
            ['R2.09', 'Introduction to web development', 3],
            ['R2.10', 'English communication and technical English development', 12],
            ['R2.11', 'Professional communication 2', 6],
            ['R2.12', 'PPP for formalizing the project', 2],
            ['R2.13', 'Digital systems mathematics', 3],
            ['R2.14', 'Mathematical analysis of signals', 4],
            ['SAÉ2.01', 'Build a computer network for a small structure', 20],
            ['SAÉ2.04', 'Semester 2 integrative project', 17],
            ['SAÉ2.05', 'Portfolio', 2],
          ],
        },
      ],
    },
    c2: {
      tag: 'Skill C2',
      title: 'Connect businesses and users',
      context: 'BUT 1 level for discovering transmissions and ToIP.',
      learned: 'Measure and analyse signals, characterise elementary transmission systems and adapt communication to the audience.',
      badges: ['WiFi', '802.11', '2.4 GHz / 5 GHz', 'Radio measurements', 'ToIP'],
      note: 'The displayed coefficients correspond to this academic year and may change from one year to another.',
      semesters: [
        {
          title: 'Semester 1',
          items: [
            ['R1.01', 'Introduction to local networks', 4],
            ['R1.03', 'Local networks and active equipment', 2],
            ['R1.04', 'Fundamentals of electronic systems', 8],
            ['R1.05', 'Transmission media for local networks', 6],
            ['R1.10', 'English communication and technical vocabulary', 5],
            ['R1.11', 'Professional communication 1', 5],
            ['R1.12', 'PPP for understanding the professional field', 2],
            ['R1.13', 'Signal mathematics', 9],
            ['R1.14', 'Transmission mathematics', 9],
            ['R1.15', 'Project management', 3],
            ['SAÉ1.03', 'Discover a transmission device', 36],
          ],
        },
        {
          title: 'Semester 2',
          items: [
            ['R2.01', 'Internet technology', 5],
            ['R2.04', 'Introduction to enterprise telephony', 3],
            ['R2.05', 'Signals and systems for transmissions', 10],
            ['R2.06', 'Information digitization', 7],
            ['R2.10', 'English communication and technical English development', 4],
            ['R2.11', 'Professional communication 2', 4],
            ['R2.12', 'PPP for formalizing the project', 2],
            ['R2.13', 'Digital systems mathematics', 3],
            ['R2.14', 'Mathematical analysis of signals', 9],
            ['SAÉ2.02', 'Measure and characterize a signal or system', 20],
            ['SAÉ2.04', 'Semester 2 integrative project', 15],
            ['SAÉ2.05', 'Portfolio', 2],
          ],
        },
      ],
    },
    c3: {
      tag: 'Skill C3',
      title: 'Create tools and applications for RT',
      context: 'BUT 1 level for joining an IT service environment.',
      learned: 'Read, run, correct and modify a program, understand web technologies and choose suitable data management mechanisms.',
      badges: ['Python', 'HTML/CSS', 'JavaScript', 'JSON', 'Git'],
      note: 'The displayed coefficients correspond to this academic year and may change from one year to another.',
      semesters: [
        {
          title: 'Semester 1',
          items: [
            ['R1.01', 'Introduction to local networks', 5],
            ['R1.03', 'Local networks and active equipment', 2],
            ['R1.06', 'Digital and computer system architecture', 5],
            ['R1.07', 'Programming fundamentals', 19],
            ['R1.08', 'Operating system basics', 6],
            ['R1.09', 'Introduction to web technologies', 4],
            ['R1.10', 'English communication and technical vocabulary', 5],
            ['R1.11', 'Professional communication 1', 5],
            ['R1.12', 'PPP for understanding the professional field', 2],
            ['R1.15', 'Project management', 3],
            ['SAÉ1.04', 'Present yourself online', 8],
            ['SAÉ1.05', 'Process data', 35],
          ],
        },
        {
          title: 'Semester 2',
          items: [
            ['R2.01', 'Internet technology', 5],
            ['R2.02', 'System administration and virtualization fundamentals', 3],
            ['R2.04', 'Introduction to enterprise telephony', 3],
            ['R2.07', 'Data sources', 7],
            ['R2.08', 'Structured data analysis and processing', 7],
            ['R2.09', 'Introduction to web development', 8],
            ['R2.10', 'English communication and technical English development', 4],
            ['R2.11', 'Professional communication 2', 4],
            ['R2.12', 'PPP for formalizing the project', 2],
            ['R2.13', 'Digital systems mathematics', 6],
            ['SAÉ2.03', 'Implement an IT solution for a company', 25],
            ['SAÉ2.04', 'Semester 2 integrative project', 17],
            ['SAÉ2.05', 'Portfolio', 2],
          ],
        },
      ],
    },
  },
};

/* -- Références DOM modal -- */
const modalOverlay = document.getElementById('modal-overlay');
const modalBox     = document.getElementById('modal-box');
let lastModalTrigger = null;

function getModalData(key) {
  return projectModals[currentLang][key] || skillModals[currentLang][key];
}

const skillTitleKeys = {
  c1: 'skills.ue21',
  c2: 'skills.ue22',
  c3: 'skills.ue23',
};

function getSkillTitle(skillKey) {
  const titleKey = skillTitleKeys[skillKey];
  return translations[currentLang][titleKey] || translations.fr[titleKey] || skillKey.toUpperCase();
}

function renderModalCompetenceEvidence(projectKey) {
  const project = getProjectConfig(projectKey);
  const competences = project?.competences || [];
  if (!competences.length) return '';

  const items = competences.map(item => {
    const evidence = translations[currentLang][item.evidenceKey] || translations.fr[item.evidenceKey] || '';
    return `
      <li>
        <strong>${escapeHTML(getSkillTitle(item.key))}</strong>
        <span>${escapeHTML(evidence)}</span>
      </li>
    `;
  }).join('');

  return `<ul class="modal-competence-list">${items}</ul>`;
}

function renderSkillSemesters(data) {
  const coefLabel = currentLang === 'fr' ? 'Coef.' : 'Coeff.';
  const semesters = data.semesters.map(semester => {
    const items = semester.items.map(([code, name, coef]) => `
      <li>
        <span><strong class="skill-code">${escapeHTML(code)}</strong> - ${escapeHTML(name)}</span>
        <strong>${coefLabel} ${escapeHTML(String(coef))}</strong>
      </li>
    `).join('');

    return `
      <details class="skill-semester-details modal-skill-semester" open>
        <summary>${escapeHTML(semester.title)}</summary>
        <ul class="skill-coef-list">${items}</ul>
      </details>
    `;
  }).join('');

  return `<p class="modal-skill-note">${escapeHTML(data.note)}</p>${semesters}`;
}

/* -- Construire et ouvrir le modal -- */
function openModal(projectKey, trigger = null) {
  const data = getModalData(projectKey);
  if (!data) return;
  if (trigger) lastModalTrigger = trigger;
  else if (!lastModalTrigger) lastModalTrigger = document.activeElement;

  const t = translations[currentLang];
  const isSkill = Boolean(skillModals[currentLang][projectKey]);

  // Remplir les champs
  document.getElementById('modal-tag').textContent          = data.tag;
  document.getElementById('modal-title').textContent        = data.title;
  document.getElementById('modal-label-context').textContent = isSkill ? t['modal.skill.label.context'] : t['modal.label.context'];
  document.getElementById('modal-context').textContent      = data.context;
  const tasksSection = document.getElementById('modal-tasks-section');
  const tasksText = document.getElementById('modal-tasks');
  tasksSection.hidden = !data.tasks;
  document.getElementById('modal-label-tasks').textContent  = t['modal.label.tasks'];
  tasksText.textContent = data.tasks || '';
  document.getElementById('modal-label-learned').textContent = isSkill ? t['modal.skill.label.learned'] : t['modal.label.learned'];
  document.getElementById('modal-learned').textContent      = data.learned;
  const competencesSection = document.getElementById('modal-competences-section');
  const competencesContent = document.getElementById('modal-competences');
  const competenceEvidence = isSkill ? '' : renderModalCompetenceEvidence(projectKey);
  competencesSection.hidden = !competenceEvidence;
  document.getElementById('modal-label-competences').textContent = t['modal.label.competences'];
  competencesContent.innerHTML = competenceEvidence;
  const englishSection = document.getElementById('modal-english-section');
  const englishText = document.getElementById('modal-english');
  englishSection.hidden = !data.englishSummary;
  document.getElementById('modal-label-english').textContent = t['modal.label.english'];
  englishText.textContent = data.englishSummary || '';
  document.getElementById('modal-label-tech').textContent   = isSkill ? t['modal.skill.label.tech'] : t['modal.label.tech'];
  document.getElementById('modal-label-proof').textContent  = isSkill ? t['modal.skill.label.proof'] : t['modal.label.proof'];
  document.getElementById('modal-proof').innerHTML          = isSkill ? renderSkillSemesters(data) : data.proof;

  // Badges technologies
  const badgesEl = document.getElementById('modal-badges');
  badgesEl.innerHTML = (data.badges || [])
    .map(b => `<span class="badge badge-orange">${escapeHTML(b)}</span>`)
    .join('');

  // Fiches compétences (matrice e-portfolio) : remplace la mise en page standard
  const sheetsEl = document.getElementById('modal-sheets');
  const infoEl = document.getElementById('modal-info');
  const hasSheets = Array.isArray(data.sheets);
  sheetsEl.hidden = !hasSheets;
  infoEl.hidden = hasSheets;
  sheetsEl.innerHTML = hasSheets ? renderSae302Sheets(data) : '';

  // Images / vidéos (réelles si src fourni, placeholder sinon)
  const imagesEl = document.getElementById('modal-images');
  const modalBody = document.querySelector('.modal-body');
  const images = data.images || [];
  const hasImages = images.length > 0;
  imagesEl.hidden = !hasImages;
  modalBody.classList.toggle('modal-body--single', !hasImages);
  modalBody.classList.toggle('modal-body--sheets', hasSheets);
  const openLabel = currentLang === 'fr' ? 'Ouvrir' : 'Open';
  const projectTitle = escapeHTML(data.title || '');
  imagesEl.innerHTML = images.map(src => {
    if (!src) return `<div class="modal-img-placeholder">
           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
           <span>Ajouter une photo</span>
         </div>`;
    if (/\.mp4$/i.test(src)) return `<video class="modal-img" src="${src}" controls preload="metadata"></video>`;
    if (/\.pdf$/i.test(src)) {
      const name = getDocumentName(src);
      return `<a class="modal-pdf-card" href="${src}" target="_blank" rel="noopener noreferrer">
        <svg class="modal-pdf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/></svg>
        <span class="modal-pdf-name">${escapeHTML(name)}</span>
        <span class="modal-pdf-btn">${openLabel} →</span>
      </a>`;
    }
    if (/\.xlsx?$/i.test(src)) {
      const name = getDocumentName(src);
      return `<a class="modal-pdf-card modal-file-card--sheet" href="${src}" target="_blank" rel="noopener noreferrer">
        <svg class="modal-pdf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M8 12h8M8 16h8M11 9v10M15 9v10"/></svg>
        <span class="modal-pdf-name">${name}</span>
        <span class="modal-pdf-btn">${currentLang === 'fr' ? 'Ouvrir' : 'Open'} →</span>
      </a>`;
    }
    if (/\.docx?$/i.test(src)) {
      const name = getDocumentName(src);
      return `<a class="modal-pdf-card modal-file-card--doc" href="${src}" target="_blank" rel="noopener noreferrer">
        <svg class="modal-pdf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="15" x2="16" y2="15"/><line x1="8" y1="18" x2="13" y2="18"/></svg>
        <span class="modal-pdf-name">${name}</span>
        <span class="modal-pdf-btn">${currentLang === 'fr' ? 'Ouvrir' : 'Open'} →</span>
      </a>`;
    }
    const altText = currentLang === 'fr' ? `Capture du projet : ${projectTitle}` : `Project screenshot: ${projectTitle}`;
    return `<a href="${src}" target="_blank" rel="noopener" class="modal-img-link"><img class="modal-img" src="${src}" alt="${altText}" loading="lazy"></a>`;
  }).join('');

  // Afficher
  document.body.style.overflow = 'hidden';
  modalBox.scrollTop = 0;
  modalOverlay.classList.add('open');
  document.getElementById('modal-close').focus({ preventScroll: true });
  modalBox.scrollTop = 0;

  // Stocker la clé pour la mise à jour langue
  modalOverlay.dataset.currentProject = projectKey;
}

/* -- Fermer le modal -- */
function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
  // Lien direct #sae302 : on retire l'ancre pour qu'un nouveau clic sur le lien rouvre la fiche
  if (location.hash === '#sae302') {
    history.replaceState(null, '', location.pathname + location.search);
  }
  if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
    lastModalTrigger.focus();
  }
  lastModalTrigger = null;
}

function getModalFocusableElements() {
  return modalBox.querySelectorAll(
    'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
  );
}

function trapModalFocus(e) {
  const focusable = Array.from(getModalFocusableElements());
  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

/* -- Accès rapide SAÉ 3.02 : popup en haut du site + lien direct index.html#sae302 -- */
(function () {
  const popup = document.getElementById('sae-popup');
  const openBtn = document.getElementById('sae-popup-open');
  const closeBtn = document.getElementById('sae-popup-close');
  if (!popup || !openBtn || !closeBtn) return;

  try {
    if (sessionStorage.getItem('saePopupHidden') === '1') popup.hidden = true;
  } catch { /* stockage indisponible : le popup reste affiché */ }

  openBtn.addEventListener('click', () => openModal('sae302', openBtn));
  closeBtn.addEventListener('click', () => {
    popup.hidden = true;
    try { sessionStorage.setItem('saePopupHidden', '1'); } catch { /* ignoré */ }
  });

  const openFromHash = () => {
    if (location.hash === '#sae302') openModal('sae302');
  };
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();

/* -- Navigation entre les fiches compétences dans la modale -- */
document.getElementById('modal-sheets').addEventListener('click', e => {
  const btn = e.target.closest('[data-sheet-target]');
  if (!btn) return;
  const target = document.getElementById(btn.dataset.sheetTarget);
  if (!target) return;
  target.scrollIntoView({ behavior: shouldReduceMotion() ? 'auto' : 'smooth', block: 'start' });
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
});

/* -- Fermeture avec bouton X, clic fond et Échap -- */
document.getElementById('modal-close').addEventListener('click', closeModal);

modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});

document.addEventListener('keydown', e => {
  if (!modalOverlay.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'Tab') trapModalFocus(e);
});

/* -- Mettre à jour le modal si langue change pendant qu'il est ouvert -- */
const _originalToggle = toggleLanguage;
toggleLanguage = function() {
  _originalToggle();
  const key = modalOverlay.dataset.currentProject;
  if (modalOverlay.classList.contains('open') && key) openModal(key, lastModalTrigger);
};

/* =============================================
   CANVAS RÉSEAU ANIMÉ
   ============================================= */
(function () {
  if (shouldReduceMotion()) return;

  const cvs = document.createElement('canvas');
  cvs.id = 'network-canvas';
  cvs.setAttribute('aria-hidden', 'true');
  document.body.prepend(cvs);
  const ctx = cvs.getContext('2d');

  const ORANGE = '255,107,53';
  const N      = 60;
  const D_NODE = 145;
  const D_MOUSE= 200;

  let W, H, mouse = { x: -9999, y: -9999 };

  function resize() {
    W = cvs.width  = window.innerWidth;
    H = cvs.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  const nodes = Array.from({ length: N }, () => ({
    x:  Math.random() * window.innerWidth,
    y:  Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r:  Math.random() * 1.4 + 0.8,
  }));

  function frame() {
    ctx.clearRect(0, 0, W, H);

    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    });

    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
        if (d < D_NODE) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(${ORANGE},${(1 - d / D_NODE) * 0.15})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
      const md = Math.hypot(nodes[i].x - mouse.x, nodes[i].y - mouse.y);
      if (md < D_MOUSE) {
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(${ORANGE},${(1 - md / D_MOUSE) * 0.45})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${ORANGE},0.45)`;
      ctx.fill();
    });

    requestAnimationFrame(frame);
  }
  frame();
})();

/* =============================================
   TILT 3D SUR LES CARTES PROJETS
   ============================================= */
if (!shouldReduceMotion()) {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'border-color 0.25s, box-shadow 0.25s, transform 0.08s ease';
    });

    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const x  = (e.clientX - r.left) / r.width  - 0.5;
      const y  = (e.clientY - r.top)  / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.45s ease, border-color 0.25s, box-shadow 0.25s';
      card.style.transform  = '';
      setTimeout(() => { card.style.transition = ''; card.style.transform = ''; }, 450);
    });
  });
}
