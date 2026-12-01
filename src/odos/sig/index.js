// Signature hero component per module page: the product doing its job, animated.
// Each file here is self-contained (component + its own CSS) and picked up automatically by name.
// Missing files fall back to the static screens in previews.jsx.
const FILES = import.meta.glob('./*.jsx', { eager: true });
const SLUG = {
  financeiro: 'gerenciador-financeiro', pessoas: 'gestao-pessoas', varejo: 'gestao-varejo',
  merchandising: 'merchandising', rastreamento: 'rastreamento-veicular', tms: 'tms',
};
export const SIGNATURES = Object.fromEntries(
  Object.entries(FILES).map(([path, mod]) => [SLUG[path.slice(2, -4)], mod.default]).filter(([slug, c]) => slug && c),
);
