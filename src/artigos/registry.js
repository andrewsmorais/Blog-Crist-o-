// Registro dos artigos novos. Para publicar um artigo: crie src/artigos/<slug>.jsx
// exportando `meta` (dados do artigo) e o componente padrão (corpo do texto).
// Ele aparece sozinho na página inicial, na categoria, nos relacionados e no sitemap.
const modules = import.meta.glob('./*.jsx', { eager: true });

export const CATEGORY_LINKS = {
  'Estudos Bíblicos': '/estudos-biblicos',
  Devocionais: '/devocionais',
  'Personagens Bíblicos': '/personagens-biblicos',
  Testemunhos: '/testemunhos',
  'Atividades Bíblicas Infantis': '/atividades-biblicas-infantis',
  Notícias: '/noticias',
};

export const novosArtigos = Object.entries(modules)
  .filter(([, mod]) => mod.meta && mod.default)
  .map(([file, mod]) => {
    const slug = file.replace('./', '').replace('.jsx', '');
    return {
      ...mod.meta,
      slug,
      link: '/' + slug,
      image: mod.meta.image || `/capas/${slug}.webp`,
      Body: mod.default,
    };
  })
  .sort((a, b) => {
    const ka = a.dateISO + a.slug;
    const kb = b.dateISO + b.slug;
    return kb > ka ? 1 : kb < ka ? -1 : 0;
  });
