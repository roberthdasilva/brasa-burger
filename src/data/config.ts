export const STORE = {
  name: "BRASA Burger",
  // Somente dígitos, com código do país e DDD. Ex.: 55 + DDD + número.
  // Deixe vazio para usar o modo de resumo sem abrir um número fictício.
  whatsapp: "",
  deliveryFee: 790,
  address: "Rua das Brasas, 180 · Varjota, Fortaleza — CE",
  addressNote: "Endereço fictício para demonstração.",
  hours: "Terça a domingo, das 18h às 23h",
  deliveryArea: "Varjota, Meireles, Aldeota e Cocó",
  cartKey: "brasa-burger:cart:v1",
};
export const whatsappNumber = () =>
  /^\d{12,13}$/.test(STORE.whatsapp) ? STORE.whatsapp : null;
