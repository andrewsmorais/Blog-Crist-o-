import React from 'react';

function pickLayoutSplit(total) {
  if (total <= 3) {
    return { mode: 'simple', rightCount: 0, bottomCols: total };
  }
  if (total <= 5) {
    return { mode: 'two-col', rightCount: total - 1, bottomCols: 0 };
  }
  if (total <= 8) {
    return { mode: 'three-col', rightCount: total - 3, bottomCols: 0 };
  }
  // Preferir grade de 4 colunas abaixo sem deixar nenhum espaço vazio
  for (const rc of [4, 3, 5]) {
    const rem = total - (3 + rc);
    if (rem > 0 && rem % 4 === 0) {
      return { mode: 'three-col', rightCount: rc, bottomCols: 4 };
    }
  }
  // Caso o restante feche exato em 3 colunas (ex.: 13 = 7 + 6)
  for (const rc of [4, 3, 5]) {
    const rem = total - (3 + rc);
    if (rem > 0 && rem % 3 === 0) {
      return { mode: 'three-col', rightCount: rc, bottomCols: 3 };
    }
  }
  return { mode: 'three-col', rightCount: 4, bottomCols: 4 };
}

export default function CategoryMagazinePage({ title, subtitle, items, footerNote }) {
  // Remove duplicados preservando a ordem
  const seen = new Set();
  const list = items.filter((item) => {
    if (!item || !item.link || seen.has(item.link)) return false;
    seen.add(item.link);
    return true;
  });

  const { mode, rightCount, bottomCols } = pickLayoutSplit(list.length);

  if (mode === 'simple') {
    return (
      <main className="section-mb">
        <div className="cat-page-head">
          <h1 className="cat-page-h1">{title}</h1>
          {subtitle && <p className="cat-page-sub">{subtitle}</p>}
        </div>
        <div className="hague-grid-3">
          {list.map((art) => (
            <article className="hague-card" key={art.link}>
              <a href={art.link}>
                <img src={art.image} alt={art.title} className="hague-card-img" loading="lazy" width="600" height="375" />
                <span className="hague-cat">{art.category || title}</span>
                <h2 className="hague-card-title">{art.title}</h2>
                {art.meta && <div className="hague-meta">{art.meta}</div>}
                {art.excerpt && <p className="hague-excerpt">{art.excerpt}</p>}
              </a>
            </article>
          ))}
        </div>
        {footerNote}
      </main>
    );
  }

  if (mode === 'two-col') {
    const mainArt = list[0];
    const sideArts = list.slice(1);
    return (
      <main className="section-mb">
        <div className="cat-page-head">
          <h1 className="cat-page-h1">{title}</h1>
          {subtitle && <p className="cat-page-sub">{subtitle}</p>}
        </div>

        <section className="cat-mag-2col">
          <article className="cat-mag-2col-main">
            <a href={mainArt.link} className="hague-hero-center-link">
              <div className="hague-hero-media">
                <img src={mainArt.image} alt={mainArt.title} className="hague-hero-img" fetchPriority="high" width="1200" height="675" />
              </div>
              <div className="hague-hero-body">
                <span className="hague-cat">{mainArt.category || title}</span>
                <h2 className="hague-hero-title">{mainArt.title}</h2>
                {mainArt.excerpt && <p className="hague-hero-excerpt">{mainArt.excerpt}</p>}
                {mainArt.meta && <div className="hague-meta">{mainArt.meta}</div>}
              </div>
            </a>
          </article>

          <aside className="cat-mag-2col-side" aria-label={`Mais artigos de ${title}`}>
            <h2 className="hague-col-heading">Mais em {title}</h2>
            <div className="hague-latest-list">
              {sideArts.map((art) => (
                <a key={art.link} href={art.link} className="hague-latest-item">
                  <div className="hague-latest-text">
                    <h3 className="hague-latest-title">{art.title}</h3>
                    {art.excerpt && <p className="hague-latest-excerpt">{art.excerpt}</p>}
                    {art.meta && <div className="hague-meta">{art.meta}</div>}
                  </div>
                  <img src={art.image} alt={art.title} className="hague-latest-thumb" loading="lazy" width="164" height="120" />
                </a>
              ))}
            </div>
          </aside>
        </section>

        {footerNote}
      </main>
    );
  }

  // Modo 3 colunas no topo (iguais à primeira página) + grade completa abaixo sem espaço em branco
  const centerArt = list[0];
  const leftArts = list.slice(1, 3);
  const rightArts = list.slice(3, 3 + rightCount);
  const restArts = list.slice(3 + rightCount);

  return (
    <main className="section-mb">
      <div className="cat-page-head">
        <h1 className="cat-page-h1">{title}</h1>
        {subtitle && <p className="cat-page-sub">{subtitle}</p>}
      </div>

      <section className="hague-hero-section">
        <div className="hague-hero-grid">
          {/* COLUNA ESQUERDA: 2 ARTIGOS MENORES EMPILHADOS */}
          <div className="hague-hero-left">
            {leftArts.map((art) => (
              <article className="hague-side-card" key={art.link}>
                <a href={art.link}>
                  <img src={art.image} alt={art.title} className="hague-side-img" loading="eager" width="600" height="375" />
                  <span className="hague-cat">{art.category || title}</span>
                  <h2 className="hague-side-title">{art.title}</h2>
                  {art.meta && <div className="hague-meta">{art.meta}</div>}
                </a>
              </article>
            ))}
          </div>

          {/* COLUNA CENTRAL: ARTIGO PRINCIPAL MAIOR EM DESTAQUE */}
          <article className="hague-hero-center">
            <a href={centerArt.link} className="hague-hero-center-link">
              <div className="hague-hero-media">
                <img src={centerArt.image} alt={centerArt.title} className="hague-hero-img" fetchPriority="high" width="1200" height="675" />
              </div>
              <div className="hague-hero-body">
                <span className="hague-cat">{centerArt.category || title}</span>
                <h2 className="hague-hero-title">{centerArt.title}</h2>
                {centerArt.excerpt && <p className="hague-hero-excerpt">{centerArt.excerpt}</p>}
                {centerArt.meta && <div className="hague-meta">{centerArt.meta}</div>}
              </div>
            </a>
          </article>

          {/* COLUNA DIREITA: ARTIGOS MENORES EM LISTA COMPACTA */}
          <aside className="hague-hero-right" aria-label={`Mais artigos de ${title}`}>
            <h2 className="hague-col-heading">Mais em {title}</h2>
            <div className="hague-latest-list">
              {rightArts.map((art) => (
                <a key={art.link} href={art.link} className="hague-latest-item">
                  <div className="hague-latest-text">
                    <h3 className="hague-latest-title">{art.title}</h3>
                    {art.meta && <div className="hague-meta">{art.meta}</div>}
                  </div>
                  <img src={art.image} alt={art.title} className="hague-latest-thumb" loading="lazy" width="164" height="120" />
                </a>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {restArts.length > 0 && (
        <section className="hague-section">
          <div className="hague-section-head">
            <h2 className="hague-section-title">Mais artigos de {title}</h2>
          </div>
          <div className={bottomCols === 3 ? 'hague-grid-3' : 'hague-grid-4'}>
            {restArts.map((art) => (
              <article className="hague-card" key={art.link}>
                <a href={art.link}>
                  <img src={art.image} alt={art.title} className="hague-card-img" loading="lazy" width="600" height="375" />
                  <span className="hague-cat">{art.category || title}</span>
                  <h3 className="hague-card-title">{art.title}</h3>
                  {art.meta && <div className="hague-meta">{art.meta}</div>}
                  {art.excerpt && <p className="hague-excerpt">{art.excerpt}</p>}
                </a>
              </article>
            ))}
          </div>
        </section>
      )}

      {footerNote}
    </main>
  );
}
