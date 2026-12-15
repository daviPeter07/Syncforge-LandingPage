export const SEO_TITLE = "SyncForge | Software house em Manaus";

export const SEO_DESCRIPTION =
  "Software house de Manaus (AM), no Coroado, Zona Leste. Criamos sistemas, sites e automações sob medida que organizam vendas, estoque, contas e clientes da sua empresa.";

/**
 * Onde a empresa fica e quem ela atende de perto. Usado nos dados estruturados,
 * no rodapé, no contato e no /llms.txt, para buscas locais ("software house perto de mim").
 */
export const BUSINESS_LOCATION = {
  neighborhood: "Coroado",
  zone: "Zona Leste",
  city: "Manaus",
  state: "AM",
  nearbyNeighborhoods: [
    "Aleixo",
    "Japiim",
    "Armando Mendes",
    "Zumbi dos Palmares",
    "São José Operário",
    "Tancredo Neves",
    "Distrito Industrial",
    "Petrópolis",
    "Parque Dez de Novembro",
    "Flores",
  ],
} as const;

export const BUSINESS_LOCATION_LABEL = `${BUSINESS_LOCATION.neighborhood}, ${BUSINESS_LOCATION.city} - ${BUSINESS_LOCATION.state}`;

export const SOCIAL_IMAGE_ALT =
  "SyncForge: sistemas e sites que tiram o seu negócio do improviso";

/** Frase do Hero quebrada em duas linhas fixas para a imagem de compartilhamento. */
export const SOCIAL_IMAGE_CONTENT = {
  firstLine: "Sistemas e sites que tiram",
  secondLine: "o seu negócio",
  highlight: "do improviso.",
};
