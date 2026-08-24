import type { TypeInput } from "../types/TypeInput";

const escapeXml = (str: unknown): string =>
  String(str ?? "").replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);

const sanitizeXmlTag = (name: string): string => {
  let tag = name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9_]/g, "_")
    .replace(/^_+|_+$/g, "");

  if (!tag) tag = "champ";
  if (/^[0-9]/.test(tag)) tag = `_${tag}`;
  return tag;
};

const escapeYaml = (str: unknown): string =>
  String(str ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\n/g, "\\n");

const escapeQuotes = (str: unknown): string =>
  String(str ?? "").replace(/"/g, '\\"');

export const formatters: Record<string, (baseForm: TypeInput[]) => string> = {
  Json: (baseForm) => {
    const objetFormulaire = baseForm.reduce(
      (acc, champ) => {
        acc[champ.name] = champ.value;
        return acc;
      },
      {} as Record<string, unknown>,
    );
    return JSON.stringify(objetFormulaire, null, 2);
  },

  "W++": (baseForm) => {
    const nomBot = escapeQuotes(baseForm[0]?.value || "Inconnu");
    const champs = baseForm.slice(1);
    const attributs = champs
      .map((c) => `${c.name}("${escapeQuotes(c.value)}")`)
      .join(" + ");

    return `[Character("${nomBot}") {\n  ${attributs}\n}]`;
  },

  Markdown: (baseForm) => {
    const nomBot = baseForm[0]?.value ? String(baseForm[0].value) : "Inconnu";
    const champs = baseForm.slice(1);
    const lignes = champs.map((c) => `- **${c.name}** : ${c.value ?? ""}`);
    return `# ${nomBot}\n\n${lignes.join("\n")}`;
  },

  XML: (baseForm) => {
    const nomBot = escapeXml(baseForm[0]?.value || "Inconnu");
    const champs = baseForm.slice(1);

    const tags = champs.map((champ) => {
      const tagName = sanitizeXmlTag(champ.name);
      return `    <${tagName}>${escapeXml(champ.value)}</${tagName}>`;
    });

    return `<character>\n    <name>${nomBot}</name>\n${tags.join("\n")}\n</character>`;
  },

  Narratif: (baseForm) => {
    const nomBot = baseForm[0]?.value ? String(baseForm[0].value) : "Inconnu";
    const champs = baseForm.slice(1);

    if (champs.length === 0)
      return `${nomBot} n'a pas de caractéristiques précises.`;

    const descriptions = champs.map(
      (c) => `${c.name.toLowerCase()} : ${c.value ?? ""}`,
    );
    return `${nomBot} possède les caractéristiques suivantes : ${descriptions.join(", ")}.`;
  },

  Yaml: (baseForm) => {
    const nomBot = escapeYaml(baseForm[0]?.value || "Inconnu");
    const champs = baseForm.slice(1);

    const lignes = champs.map(
      (c) => `  "${escapeYaml(c.name)}": "${escapeYaml(c.value)}"`,
    );
    return `name: "${nomBot}"\nattributes:\n${lignes.join("\n")}`;
  },

  "Texte Brut": (baseForm) => {
    const nomBot = baseForm[0]?.value ? String(baseForm[0].value) : "Inconnu";
    const champs = baseForm.slice(1);
    const lignes = champs.map((c) => `${c.name} : ${c.value ?? ""}`);
    return `Nom : ${nomBot}\n${lignes.join("\n")}`;
  },

  CharCardV2: (baseForm) => {
    const nomBot = baseForm[0]?.value ? String(baseForm[0].value) : "Inconnu";
    const champs = baseForm.slice(1);

    const dataFields = champs.reduce(
      (acc, c) => {
        acc[c.name] = c.value ?? "";
        return acc;
      },
      {} as Record<string, unknown>,
    );

    const card = {
      spec: "chara_card_v2",
      spec_version: "2.0",
      data: {
        name: nomBot,
        ...dataFields,
      },
    };

    return JSON.stringify(card, null, 2);
  },
};
