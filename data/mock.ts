export const currentUser = {
  id: 'u1',
  name: 'Abdou Wahab Ben Geloune',
  email: 'abdouwahab@groupeweego.com',
  role: 'Directeur Groupe',
  avatar: 'AW',
  filiale: 'Groupe',
};

export const filialesData = ['Groupe', 'Sénégal', 'Guinée'];

export const kpiData = {
  projetsActifs: 24,
  projetsVariation: +3,
  budgetEngage: 4_820_000_000,
  budgetVariation: 8.2,
  pipelineValeur: 2_350_000_000,
  pipelineCount: 18,
  vehiculesOk: 47,
  vehiculesTotal: 52,
};

export const projetsAvancement = [
  { mois: 'Oct', Sénégal: 62, Guinée: 45 },
  { mois: 'Nov', Sénégal: 68, Guinée: 51 },
  { mois: 'Déc', Sénégal: 72, Guinée: 58 },
  { mois: 'Jan', Sénégal: 78, Guinée: 63 },
  { mois: 'Fév', Sénégal: 81, Guinée: 70 },
  { mois: 'Mar', Sénégal: 85, Guinée: 74 },
];

export const budgetSecteur = [
  { name: 'BTP & Immobilier', value: 38, fill: '#111111' },
  { name: 'Supply Chain', value: 28, fill: '#3A7A4A' },
  { name: 'Mobilité WOMA', value: 18, fill: '#4CAF6E' },
  { name: 'Technologies', value: 11, fill: '#1F4D2D' },
  { name: 'Institutionnel', value: 5, fill: '#94A3B8' },
];

export const alertes = [
  { id: 'a1', type: 'danger', module: 'Flotte', message: 'Toyota HJ105 — Vidange dépassée (+2400 km)', time: 'Il y a 1h' },
  { id: 'a2', type: 'warning', module: 'Stock', message: 'Ciment CEM II — Stock sous seuil minimum (12 sacs)', time: 'Il y a 3h' },
  { id: 'a3', type: 'danger', module: 'Projet', message: 'Route Coyah — Délai dépassé de 8 jours', time: 'Hier' },
  { id: 'a4', type: 'warning', module: 'Achat', message: 'BC-2025-089 — Validation direction en attente', time: 'Hier' },
  { id: 'a5', type: 'info', module: 'CRM', message: 'Réunion Royal Ark confirmée — Mercredi 10h', time: 'Aujourd\'hui' },
];

export const tachesJour = [
  { id: 't1', titre: 'Valider BC-2025-089 (Groupe Badara)', urgence: 'haute', assignee: 'MD', module: 'Achats', echeance: 'Aujourd\'hui' },
  { id: 't2', titre: 'Revue budget Projet Kaloum Q2', urgence: 'moyenne', assignee: 'AW', module: 'Projets', echeance: 'Demain' },
  { id: 't3', titre: 'Envoyer contrat Royal Ark (signé)', urgence: 'haute', assignee: 'MA', module: 'CRM', echeance: 'Aujourd\'hui' },
];

export const fournisseursPerf = [
  { name: 'CFAO Equipment', performance: 94 },
  { name: 'Groupe Badara SA', performance: 88 },
  { name: 'IB Import Export', performance: 82 },
  { name: 'Sococe Distribution', performance: 76 },
  { name: 'Trans Guinée SARL', performance: 71 },
];

export const projets = [
  {
    id: 'p1', ref: 'PRJ-2025-001', nom: 'Construction Centre Commercial Kaloum',
    filiale: 'Guinée', chef: 'Ibrahima Sow', chefInitials: 'IS',
    statut: 'En cours', avancement: 67,
    budget: 1_200_000_000, depense: 804_000_000,
    dateDebut: '2024-09-01', dateFin: '2025-08-30',
    client: 'Ministère Commerce Guinée', localisation: 'Kaloum, Conakry',
    description: 'Construction d\'un centre commercial de 4 étages avec parking souterrain, 80 boutiques et espaces administratifs.',
    risque: 'Moyen',
    equipe: ['Ibrahima Sow', 'Mariama Diallo', 'Sékou Condé', 'Fatoumata Bah'],
  },
  {
    id: 'p2', ref: 'PRJ-2025-002', nom: 'Réhabilitation Route Coyah–Kindia',
    filiale: 'Guinée', chef: 'Mamadou Barry', chefInitials: 'MB',
    statut: 'En cours', avancement: 43,
    budget: 2_800_000_000, depense: 1_204_000_000,
    dateDebut: '2024-11-15', dateFin: '2025-11-14',
    client: 'BCRG / UE', localisation: 'Axe Coyah–Kindia',
    description: 'Réhabilitation de 87 km de route nationale avec pose de 12 ponceaux et signalisation complète.',
    risque: 'Élevé',
    equipe: ['Mamadou Barry', 'Alpha Diallo', 'Nènè Camara'],
  },
  {
    id: 'p3', ref: 'PRJ-2025-003', nom: 'Immeuble de Bureaux Plateau Dakar',
    filiale: 'Sénégal', chef: 'Oumar Ndoye', chefInitials: 'ON',
    statut: 'En cours', avancement: 85,
    budget: 650_000_000, depense: 552_500_000,
    dateDebut: '2024-06-01', dateFin: '2025-05-31',
    client: 'Groupe Saër Invest', localisation: 'Plateau, Dakar',
    description: 'Construction R+5 de bureaux haut standing avec climatisation centralisée et groupe électrogène.',
    risque: 'Faible',
    equipe: ['Oumar Ndoye', 'Astou Diagne', 'Mbaye Fall'],
  },
  {
    id: 'p4', ref: 'PRJ-2025-004', nom: 'Entrepôt Logistique Matoto',
    filiale: 'Guinée', chef: 'Thierno Baldé', chefInitials: 'TB',
    statut: 'En attente', avancement: 0,
    budget: 420_000_000, depense: 0,
    dateDebut: '2025-04-01', dateFin: '2025-10-30',
    client: 'WEEGO Supply Chain', localisation: 'Matoto, Conakry',
    description: 'Construction d\'un entrepôt de 3500m² pour activités de stockage et distribution.',
    risque: 'Faible',
    equipe: ['Thierno Baldé', 'Kadiatou Soumah'],
  },
  {
    id: 'p5', ref: 'PRJ-2024-018', nom: 'Réseau Fibre Optique Ziguinchor',
    filiale: 'Sénégal', chef: 'Pape Sarr', chefInitials: 'PS',
    statut: 'Terminé', avancement: 100,
    budget: 380_000_000, depense: 362_000_000,
    dateDebut: '2024-02-01', dateFin: '2024-12-31',
    client: 'Sonatel / BM', localisation: 'Ziguinchor, Casamance',
    description: 'Déploiement de 120 km de fibre optique en zone péri-urbaine et rurale.',
    risque: 'Faible',
    equipe: ['Pape Sarr', 'Binta Diallo'],
  },
  {
    id: 'p6', ref: 'PRJ-2025-005', nom: 'Infrastructure Minière Boké',
    filiale: 'Guinée', chef: 'Ibrahima Sow', chefInitials: 'IS',
    statut: 'En cours', avancement: 29,
    budget: 1_850_000_000, depense: 536_500_000,
    dateDebut: '2025-01-15', dateFin: '2026-01-14',
    client: 'SMB-Winning Consortium', localisation: 'Boké, Guinée',
    description: 'Construction de bâtiments administratifs et logements pour personnel minier (120 unités).',
    risque: 'Moyen',
    equipe: ['Ibrahima Sow', 'Sékou Condé', 'Aissatou Diallo', 'Mamadou Toure'],
  },
];

export const ganttPhases = [
  { id: 'g1', phase: 'Études & Plans', debut: 0, duree: 8, statut: 'Terminé', color: '#1DB97A' },
  { id: 'g2', phase: 'Fondations', debut: 6, duree: 12, statut: 'Terminé', color: '#1DB97A' },
  { id: 'g3', phase: 'Gros Œuvre', debut: 16, duree: 20, statut: 'En cours', color: '#3A7A4A' },
  { id: 'g4', phase: 'Second Œuvre', debut: 32, duree: 16, statut: 'À venir', color: '#94A3B8' },
  { id: 'g5', phase: 'VRD & Extérieurs', debut: 40, duree: 8, statut: 'À venir', color: '#94A3B8' },
  { id: 'g6', phase: 'Réception', debut: 48, duree: 4, statut: 'À venir', color: '#2D6A3F' },
];

export const opportunites = [
  {
    id: 'o1', titre: 'Plateforme Transfer Digital', entreprise: 'Royal Ark Finance',
    initiales: 'RA', valeur: 450_000_000, probabilite: 75,
    etape: 'Négociation', proprietaire: 'MA', proprietaireNom: 'Michel Adjavon',
    dateCloture: '2025-04-30', dernierContact: 1,
    service: 'Tech', filiale: 'Groupe',
    description: 'Développement d\'une plateforme web de gestion des transferts d\'argent avec intégration mobile money.',
    contacts: [{ nom: 'Cheikh Sow', poste: 'DG', email: 'c.sow@royalark.sn', tel: '+221 77 456 78 90' }],
  },
  {
    id: 'o2', titre: 'Réhabilitation Infrastructures Portuaires',
    entreprise: 'Port Autonome Conakry', initiales: 'PC',
    valeur: 1_200_000_000, probabilite: 60,
    etape: 'Proposition', proprietaire: 'AW', proprietaireNom: 'Abdou Wahab Ben Geloune',
    dateCloture: '2025-06-15', dernierContact: 3,
    service: 'BTP', filiale: 'Guinée',
    description: 'Rénovation de 3 quais de déchargement et construction d\'entrepôts frigorifiques.',
    contacts: [{ nom: 'Bouba Camara', poste: 'Directeur Technique', email: 'b.camara@pac.gn', tel: '+224 620 11 22 33' }],
  },
  {
    id: 'o3', titre: 'Flotte Véhicules Institutionnels',
    entreprise: 'USAID Guinée', initiales: 'US',
    valeur: 320_000_000, probabilite: 45,
    etape: 'Qualification', proprietaire: 'MA', proprietaireNom: 'Michel Adjavon',
    dateCloture: '2025-05-20', dernierContact: 8,
    service: 'Mobilité', filiale: 'Guinée',
    description: 'Fourniture et maintenance de 24 véhicules 4x4 pour programmes terrain USAID.',
    contacts: [{ nom: 'James Koroma', poste: 'Operations Manager', email: 'j.koroma@usaid.gov', tel: '+224 655 00 11 22' }],
  },
  {
    id: 'o4', titre: 'Système Biométrique Présence',
    entreprise: 'Société Minière Dinguiraye', initiales: 'SM',
    valeur: 185_000_000, probabilite: 82,
    etape: 'Négociation', proprietaire: 'PS', proprietaireNom: 'Pape Sarr',
    dateCloture: '2025-04-10', dernierContact: 2,
    service: 'Tech', filiale: 'Guinée',
    description: 'Déploiement de 45 terminaux biométriques pour 2800 agents avec logiciel RH intégré.',
    contacts: [{ nom: 'Djenabou Kouyaté', poste: 'DRH', email: 'd.kouyate@smd.gn', tel: '+224 628 44 55 66' }],
  },
  {
    id: 'o5', titre: 'Construction Résidence Universitaire',
    entreprise: 'Université Cheikh Anta Diop', initiales: 'UC',
    valeur: 780_000_000, probabilite: 30,
    etape: 'Prospect', proprietaire: 'ON', proprietaireNom: 'Oumar Ndoye',
    dateCloture: '2025-08-30', dernierContact: 14,
    service: 'BTP', filiale: 'Sénégal',
    description: 'Construction de 3 bâtiments R+4 de 200 chambres étudiantes avec espaces communs.',
    contacts: [{ nom: 'Pr. Lamine Fall', poste: 'VP Finance', email: 'l.fall@ucad.edu.sn', tel: '+221 33 820 00 00' }],
  },
  {
    id: 'o6', titre: 'Supply Chain Minier — Boké',
    entreprise: 'WCS Mining Boké', initiales: 'WC',
    valeur: 920_000_000, probabilite: 68,
    etape: 'Proposition', proprietaire: 'AW', proprietaireNom: 'Abdou Wahab Ben Geloune',
    dateCloture: '2025-05-30', dernierContact: 4,
    service: 'Supply', filiale: 'Guinée',
    description: 'Gestion complète de la chaîne d\'approvisionnement pour site minier: 180 références, 3 entrepôts.',
    contacts: [{ nom: 'Huang Wei', poste: 'Supply Manager', email: 'h.wei@wcs.com', tel: '+224 622 88 99 00' }],
  },
  {
    id: 'o7', titre: 'Application Mobile WOMA Pro',
    entreprise: 'Orange Guinée', initiales: 'OG',
    valeur: 260_000_000, probabilite: 55,
    etape: 'Qualification', proprietaire: 'IS', proprietaireNom: 'Ibrahima Sow',
    dateCloture: '2025-06-30', dernierContact: 5,
    service: 'Tech', filiale: 'Guinée',
    description: 'Développement app mobile de gestion de flotte avec GPS temps réel pour flottes Orange.',
    contacts: [{ nom: 'Fatou Diallo', poste: 'Directrice Digital', email: 'f.diallo@orange-guinee.com', tel: '+224 600 00 00 00' }],
  },
  {
    id: 'o8', titre: 'Centrale Solaire 500kW', entreprise: 'CBG Compagnie',
    initiales: 'CB', valeur: 540_000_000, probabilite: 20,
    etape: 'Prospect', proprietaire: 'TB', proprietaireNom: 'Thierno Baldé',
    dateCloture: '2025-09-15', dernierContact: 21,
    service: 'BTP', filiale: 'Guinée',
    description: 'Installation centrale solaire photovoltaïque avec système de stockage batteries pour site bauxite.',
    contacts: [{ nom: 'Koné Mamadou', poste: 'Directeur Technique', email: 'k.mamadou@cbg.com', tel: '+224 630 22 33 44' }],
  },
  {
    id: 'o9', titre: 'Audit & Certification ISO 27001',
    entreprise: 'Ecobank Sénégal', initiales: 'EB',
    valeur: 95_000_000, probabilite: 88,
    etape: 'Gagné', proprietaire: 'PS', proprietaireNom: 'Pape Sarr',
    dateCloture: '2025-03-31', dernierContact: 0,
    service: 'Tech', filiale: 'Sénégal',
    description: 'Mission d\'audit sécurité informatique et accompagnement certification ISO 27001.',
    contacts: [{ nom: 'Rokhaya Ndiaye', poste: 'RSSI', email: 'r.ndiaye@ecobank.com', tel: '+221 78 300 00 00' }],
  },
];

export const etapesCRM = ['Prospect', 'Qualification', 'Proposition', 'Négociation', 'Gagné', 'Perdu'];

export const vehicules = [
  { id: 'v1', immatriculation: 'RC-2345-GN', marque: 'Toyota', modele: 'Land Cruiser 200', filiale: 'Guinée', type: '4x4', statut: 'Opérationnel', km: 87420, prochainEntretien: '2025-05-10', responsable: 'Alpha Koné' },
  { id: 'v2', immatriculation: 'RC-6789-GN', marque: 'Toyota', modele: 'HJ105', filiale: 'Guinée', type: 'Pick-up', statut: 'Maintenance', km: 134200, prochainEntretien: '2025-03-15', responsable: 'Sékou Barry' },
  { id: 'v3', immatriculation: 'DK-4521-SN', marque: 'Nissan', modele: 'Patrol Y62', filiale: 'Sénégal', type: '4x4', statut: 'Opérationnel', km: 52300, prochainEntretien: '2025-06-20', responsable: 'Lamine Diop' },
  { id: 'v4', immatriculation: 'RC-1122-GN', marque: 'Mitsubishi', modele: 'L200', filiale: 'Guinée', type: 'Pick-up', statut: 'Opérationnel', km: 76800, prochainEntretien: '2025-04-15', responsable: 'Mamadou Bah' },
  { id: 'v5', immatriculation: 'RC-9900-GN', marque: 'Mercedes', modele: 'Sprinter 516', filiale: 'Guinée', type: 'Minibus', statut: 'Immobilisé', km: 198400, prochainEntretien: '2025-03-01', responsable: 'Ibrahima Kourouma' },
  { id: 'v6', immatriculation: 'DK-8833-SN', marque: 'Ford', modele: 'Ranger', filiale: 'Sénégal', type: 'Pick-up', statut: 'Opérationnel', km: 34500, prochainEntretien: '2025-07-10', responsable: 'Ousmane Sall' },
  { id: 'v7', immatriculation: 'RC-3344-GN', marque: 'Toyota', modele: 'Hilux', filiale: 'Guinée', type: 'Pick-up', statut: 'Opérationnel', km: 65200, prochainEntretien: '2025-05-25', responsable: 'Mamadou Diallo' },
];

export const commandesAchat = [
  { id: 'bc1', ref: 'BC-2025-089', fournisseur: 'Groupe Badara SA', articles: 'Ciment CEM II (200 sacs), Fer à béton 12mm', montant: 28_400_000, statut: 'Validation Direction', urgence: 'Haute', dateCreation: '2025-03-10', projet: 'PRJ-2025-001' },
  { id: 'bc2', ref: 'BC-2025-088', fournisseur: 'CFAO Equipment', articles: 'Groupe électrogène 150 KVA', montant: 78_000_000, statut: 'Livraison', urgence: 'Normale', dateCreation: '2025-03-05', projet: 'PRJ-2025-003' },
  { id: 'bc3', ref: 'BC-2025-087', fournisseur: 'IB Import Export', articles: 'Carburant gasoil (15 000L)', montant: 22_500_000, statut: 'Comptabilité', urgence: 'Normale', dateCreation: '2025-03-01', projet: 'PRJ-2025-002' },
  { id: 'bc4', ref: 'BC-2025-086', fournisseur: 'Trans Guinée SARL', articles: 'Location camion benne (30 jours)', montant: 18_000_000, statut: 'Commande', urgence: 'Basse', dateCreation: '2025-02-25', projet: 'PRJ-2025-006' },
  { id: 'bc5', ref: 'BC-2025-085', fournisseur: 'Sococe Distribution', articles: 'Peinture extérieure + primaire', montant: 9_200_000, statut: 'Terminé', urgence: 'Basse', dateCreation: '2025-02-20', projet: 'PRJ-2025-003' },
];

export const stocks = [
  { id: 's1', article: 'Ciment CEM II 42.5', categorie: 'Matériaux', qte: 12, seuil: 50, unite: 'sacs', entrepot: 'Dépôt Kaloum', statut: 'RUPTURE' },
  { id: 's2', article: 'Fer à béton 12mm', categorie: 'Métallurgie', qte: 2400, seuil: 1000, unite: 'barres', entrepot: 'Dépôt Kaloum', statut: 'OK' },
  { id: 's3', article: 'Gasoil', categorie: 'Énergie', qte: 3200, seuil: 5000, unite: 'litres', entrepot: 'Citerne Matoto', statut: 'SEUIL BAS' },
  { id: 's4', article: 'Carreaux 60x60', categorie: 'Finition', qte: 840, seuil: 200, unite: 'm²', entrepot: 'Dépôt Plateau', statut: 'OK' },
  { id: 's5', article: 'Câble électrique 6mm²', categorie: 'Électricité', qte: 890, seuil: 500, unite: 'mètres', entrepot: 'Dépôt Kaloum', statut: 'OK' },
  { id: 's6', article: 'Peinture extérieure', categorie: 'Finition', qte: 28, seuil: 40, unite: 'bidons', entrepot: 'Dépôt Plateau', statut: 'SEUIL BAS' },
];

export const notifications = [
  { id: 'n1', module: 'Flotte', titre: 'Entretien Toyota HJ105 en retard', desc: 'Vidange dépassée de 2400 km. Intervention urgente requise.', time: 'Il y a 1h', lu: false, type: 'danger' },
  { id: 'n2', module: 'Achat', titre: 'BC-2025-089 en attente validation', desc: 'Commande Groupe Badara SA — 28,4M GNF en attente de votre validation.', time: 'Il y a 2h', lu: false, type: 'warning' },
  { id: 'n3', module: 'CRM', titre: 'Réunion Royal Ark confirmée', desc: 'Michel Adjavon confirme la réunion Royal Ark — Mercredi 10h00.', time: 'Il y a 3h', lu: false, type: 'info' },
  { id: 'n4', module: 'Projet', titre: 'Route Coyah: délai dépassé', desc: 'Phase Terrassement — 8 jours de retard. Action corrective requise.', time: 'Hier 16h', lu: true, type: 'danger' },
  { id: 'n5', module: 'Stock', titre: 'Stock ciment sous seuil', desc: 'Ciment CEM II — 12 sacs restants, seuil minimum 50 sacs.', time: 'Hier 09h', lu: true, type: 'warning' },
  { id: 'n6', module: 'Projet', titre: 'Milestone atteint: Fondations Kaloum', desc: 'Phase Fondations du projet Centre Commercial Kaloum validée à 100%.', time: 'Il y a 2j', lu: true, type: 'success' },
  { id: 'n7', module: 'CRM', titre: 'Nouvelle opportunité ajoutée', desc: 'Pape Sarr a ajouté l\'opportunité Audit Ecobank (95M XOF).', time: 'Il y a 3j', lu: true, type: 'info' },
];

export const utilisateurs = [
  { id: 'u1', nom: 'Abdou Wahab Ben Geloune', email: 'abdouwahab@groupeweego.com', role: 'Super Admin', filialesAcces: ['Groupe', 'Guinée', 'Sénégal'], statut: 'Actif', lastLogin: 'Aujourd\'hui 08:24', initiales: 'AW' },
  { id: 'u2', nom: 'Michel Adjavon', email: 'michel@weego.group', role: 'Directeur Commercial', filialesAcces: ['Groupe'], statut: 'Actif', lastLogin: 'Aujourd\'hui 09:11', initiales: 'MA' },
  { id: 'u3', nom: 'Ibrahima Sow', email: 'ibrahima.sow@weego.group', role: 'Chef de Projet', filialesAcces: ['Guinée'], statut: 'Actif', lastLogin: 'Hier 17:45', initiales: 'IS' },
  { id: 'u4', nom: 'Oumar Ndoye', email: 'o.ndoye@weego.group', role: 'Chef de Projet', filialesAcces: ['Sénégal'], statut: 'Actif', lastLogin: 'Il y a 2j', initiales: 'ON' },
  { id: 'u5', nom: 'Pape Sarr', email: 'p.sarr@weego.group', role: 'Commercial', filialesAcces: ['Sénégal', 'Groupe'], statut: 'Actif', lastLogin: 'Aujourd\'hui 10:02', initiales: 'PS' },
  { id: 'u6', nom: 'Fatoumata Bah', email: 'f.bah@weego.group', role: 'Acheteur', filialesAcces: ['Guinée'], statut: 'Actif', lastLogin: 'Hier 14:30', initiales: 'FB' },
  { id: 'u7', nom: 'Astou Diagne', email: 'a.diagne@weego.group', role: 'Lecteur', filialesAcces: ['Sénégal'], statut: 'Inactif', lastLogin: 'Il y a 15j', initiales: 'AD' },
];

export const auditLog = [
  { id: 'al1', ts: '2025-03-16 09:47', user: 'Michel Adjavon', ip: '196.28.45.22', module: 'CRM', action: 'Mise à jour', objet: 'Opportunité Royal Ark', detail: 'Étape: Proposition → Négociation', filiale: 'Groupe' },
  { id: 'al2', ts: '2025-03-16 09:11', user: 'Abdou Wahab Ben Geloune', ip: '196.28.45.10', module: 'Projets', action: 'Connexion', objet: 'Session', detail: 'Connexion réussie', filiale: 'Groupe' },
  { id: 'al3', ts: '2025-03-15 17:32', user: 'Fatoumata Bah', ip: '196.28.46.88', module: 'Achats', action: 'Création', objet: 'BC-2025-089', detail: 'Bon de commande créé (28 400 000 GNF)', filiale: 'Guinée' },
  { id: 'al4', ts: '2025-03-15 16:14', user: 'Ibrahima Sow', ip: '196.28.46.14', module: 'Projets', action: 'Mise à jour', objet: 'PRJ-2025-001', detail: 'Avancement: 65% → 67%', filiale: 'Guinée' },
  { id: 'al5', ts: '2025-03-14 11:20', user: 'Pape Sarr', ip: '221.45.12.33', module: 'CRM', action: 'Création', objet: 'Opportunité Ecobank', detail: 'Nouvelle opportunité (95 000 000 XOF)', filiale: 'Sénégal' },
];

export const formatXOF = (val: number) =>
  new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(val) + ' GNF';

export const formatMillions = (val: number) => {
  if (val >= 1_000_000_000) return (val / 1_000_000_000).toFixed(1) + ' Md';
  if (val >= 1_000_000) return (val / 1_000_000).toFixed(0) + ' M';
  return val.toString();
};
