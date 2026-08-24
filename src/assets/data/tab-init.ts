export const tabinit = [
  // Identity
  {
    label: "Veuillez entrer le nom",
    name: "name",
    type: "text",
  },
  {
    label: "Veuillez sélectionner le genre",
    name: "gender",
    type: "select", // ou "text" selon vos besoins
    options: ["Homme", "Femme", "Autre"],
  },
  {
    label: "Veuillez entrer l'âge",
    name: "age",
    type: "number",
  },

  // Appearance
  {
    label: "Veuillez décrire l'apparence",
    name: "appearance",
    type: "textarea",
  },

  // Background
  {
    label: "Veuillez entrer son histoire",
    name: "background",
    type: "textarea",
  },

  // Psychology
  {
    label: "Veuillez décrire la psychologie",
    name: "psychology",
    type: "textarea",
  },

  // Behavior
  {
    label: "Veuillez décrire le comportement (Behavior)",
    name: "behavior",
    type: "textarea",
  },

  // Relationships
  {
    label: "Veuillez décrire les relations",
    name: "relationships",
    type: "textarea",
  },
];
