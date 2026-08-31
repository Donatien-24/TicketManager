export const ROLES_PAR_DEPARTEMENT = {
  "support it": [
    { value: "Technicien Support", label: "Technicien Support" },
    { value: "Technicien Senior", label: "Technicien Senior" },
    { value: "Administrateur Système", label: "Administrateur Système" },
    { value: "RESPONSABLE_IT", label: "Responsable IT" },
  ],
  réseau: [
    { value: "Technicien Réseau", label: "Technicien Réseau" },
    { value: "Administrateur Réseau", label: "Administrateur Réseau" },
    { value: "Ingénieur Réseau", label: "Ingénieur Réseau" },
  ],
  développement: [
    { value: "Développeur Junior", label: "Développeur Junior" },
    { value: "Développeur", label: "Développeur" },
    { value: "Développeur Senior", label: "Développeur Senior" },
    { value: "Chef de Projet Technique", label: "Chef de Projet Technique" },
  ],
  logiciel: [
    { value: "Technicien Logiciel", label: "Technicien Logiciel" },
    { value: "Analyste Applicatif", label: "Analyste Applicatif" },
  ],
  installation: [
    { value: "Technicien Installation", label: "Technicien Installation" },
    { value: "Technicien Maintenance", label: "Technicien Maintenance" },
  ],
  comptabilité: [
    { value: "Comptable", label: "Comptable" },
    { value: "Comptable Senior", label: "Comptable Senior" },
    { value: "Auditeur Interne", label: "Auditeur Interne" },
    { value: "Responsable Comptabilité", label: "Responsable Comptabilité" },
  ],
  finance: [
    { value: "Analyste Financier", label: "Analyste Financier" },
    { value: "Contrôleur de Gestion", label: "Contrôleur de Gestion" },
    { value: "Directeur Financier", label: "Directeur Financier" },
  ],
  "ressources humaines": [
    { value: "Assistant RH", label: "Assistant RH" },
    { value: "Chargé de Recrutement", label: "Chargé de Recrutement" },
    { value: "Gestionnaire de Paie", label: "Gestionnaire de Paie" },
    { value: "Responsable RH", label: "Responsable RH" },
  ],
  marketing: [
    { value: "Chargé de Communication", label: "Chargé de Communication" },
    { value: "Community Manager", label: "Community Manager" },
    { value: "Chef de Produit", label: "Chef de Produit" },
    { value: "Responsable Marketing", label: "Responsable Marketing" },
  ],
  commercial: [
    { value: "Commercial", label: "Commercial" },
    { value: "Chargé de Clientèle", label: "Chargé de Clientèle" },
    { value: "Responsable Commercial", label: "Responsable Commercial" },
  ],
  ventes: [
    { value: "Vendeur", label: "Vendeur" },
    { value: "Responsable de Vente", label: "Responsable de Vente" },
  ],
  juridique: [
    { value: "Juriste", label: "Juriste" },
    { value: "Assistant Juridique", label: "Assistant Juridique" },
    { value: "Responsable Juridique", label: "Responsable Juridique" },
  ],
  logistique: [
    { value: "Agent Logistique", label: "Agent Logistique" },
    { value: "Gestionnaire de Stock", label: "Gestionnaire de Stock" },
    { value: "Responsable Logistique", label: "Responsable Logistique" },
  ],
  production: [
    { value: "Opérateur de Production", label: "Opérateur de Production" },
    { value: "Chef d'Équipe", label: "Chef d'Équipe" },
    { value: "Responsable Production", label: "Responsable Production" },
  ],
  direction: [
    { value: "Assistant de Direction", label: "Assistant de Direction" },
    { value: "Directeur Général", label: "Directeur Général" },
    { value: "Directeur Adjoint", label: "Directeur Adjoint" },
  ],
};

const ROLES_PAR_DEFAUT = [
  { value: "Employé", label: "Employé" },
  { value: "Chargé de Mission", label: "Chargé de Mission" },
  { value: "Responsable", label: "Responsable" },
  { value: "RESPONSABLE_IT", label: "Responsable IT" },
];

export function rolesPour(nomDepartement) {
  const key = nomDepartement?.toLowerCase().trim();
  return ROLES_PAR_DEPARTEMENT[key] || ROLES_PAR_DEFAUT;
}
