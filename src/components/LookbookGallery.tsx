import {useEffect, useState} from 'react';
import {buildWhatsAppUrl} from '../data/catalog';

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  emphasis: string;
  subtitle: string;
  alt: string;
  aspectClass: 'ratio-3-4' | 'ratio-4-5' | 'ratio-1-1';
  objectPosition?: string;
  whatsappMsg: string;
}

const ROW_ONE_ITEMS: GalleryItem[] = [
  {
    id: 'look-rouge-jeans',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_17.23.07_37a387c3.jpeg',
    title: 'Rouge',
    emphasis: 'renda & jeans.',
    subtitle: 'Renda vermelha com jeans claro.',
    alt: 'Modelo usando corset Rouge de renda vermelha com calça jeans clara e bolsa branca',
    aspectClass: 'ratio-3-4',
    objectPosition: '50% 15%',
    whatsappMsg: 'Oi! Vi a galeria e quero saber mais sobre o corset Rouge de renda.',
  },
  {
    id: 'look-noir-alfaiataria',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_17.23.08__1__d51dc91c.jpeg',
    title: 'Noir',
    emphasis: 'renda & alfaiataria.',
    subtitle: 'Renda preta com calça pantalona.',
    alt: 'Modelo usando corset Noir de renda preta com calça preta de alfaiataria',
    aspectClass: 'ratio-3-4',
    objectPosition: '50% 12%',
    whatsappMsg: 'Oi! Vi a galeria e quero saber mais sobre o corset Noir de renda.',
  },
  {
    id: 'look-noir-estruturado',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_17.23.08_0956270d.jpeg',
    title: 'Noir',
    emphasis: 'estruturado.',
    subtitle: 'Acabamento acetinado com detalhe em renda.',
    alt: 'Detalhe de corset preto estruturado com acabamento em renda no busto e calça preta',
    aspectClass: 'ratio-3-4',
    objectPosition: '50% 20%',
    whatsappMsg: 'Oi! Vi a galeria e quero saber mais sobre o corset preto estruturado com renda.',
  },
  {
    id: 'look-cacau-branco',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_17.23.09_bc000951.jpeg',
    title: 'Cacau',
    emphasis: 'renda & branco.',
    subtitle: 'Renda marrom com alfaiataria clara.',
    alt: 'Modelo usando corset marrom de renda com calça branca de alfaiataria e bolsa dourada',
    aspectClass: 'ratio-3-4',
    objectPosition: '50% 16%',
    whatsappMsg: 'Oi! Vi a galeria e quero saber mais sobre o corset marrom de renda.',
  },
];

const ROW_TWO_ITEMS: GalleryItem[] = [
  {
    id: 'look-luna-cetim',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_17.23.09__2__0e964ae2.jpeg',
    title: 'Luna',
    emphasis: 'renda & cetim.',
    subtitle: 'Renda marfim com saia de cetim.',
    alt: 'Modelo usando corset Luna de renda marfim com saia de cetim champagne',
    aspectClass: 'ratio-4-5',
    objectPosition: '50% 15%',
    whatsappMsg: 'Oi! Vi a galeria e quero saber mais sobre o corset Luna com cetim.',
  },
  {
    id: 'catalogo-luna',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_17.23.09__3__06549d06.jpeg',
    title: 'Linha',
    emphasis: 'Luna Corset.',
    subtitle: 'Luna, Noir, Rouge, Blush e Ivory.',
    alt: 'Painel da Linha Luna Corset mostrando os modelos Luna, Noir, Rouge, Blush e Ivory',
    aspectClass: 'ratio-1-1',
    objectPosition: '50% 50%',
    whatsappMsg: 'Oi! Vi o painel da Linha Luna Corset na galeria e quero escolher o meu.',
  },
  {
    id: 'paleta-seis-looks',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_17.23.10_d6e26198.jpeg',
    title: 'Seis',
    emphasis: 'combinações.',
    subtitle: 'Do jeans casual à alfaiataria.',
    alt: 'Grade com seis variações de cores e estilos de corsets Dulce',
    aspectClass: 'ratio-3-4',
    objectPosition: '50% 15%',
    whatsappMsg: 'Oi! Vi as seis combinações na galeria e quero escolher a minha cor.',
  },
];

export function LookbookGallery() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const renderCard = (item: GalleryItem) => (
    <figure className={`gal-c ${item.aspectClass} rv`} key={item.id}>
      <button
        type="button"
        className="gal-btn"
        onClick={() => setSelected(item)}
        aria-label={`Ampliar foto: ${item.title} ${item.emphasis}`}
      >
        <img
          src={item.src}
          loading="lazy"
          referrerPolicy="no-referrer"
          alt={item.alt}
          style={item.objectPosition ? {objectPosition: item.objectPosition} : undefined}
        />
      </button>
      <figcaption>
        <div>
          <b>
            {item.title} <em>{item.emphasis}</em>
          </b>
          <span>{item.subtitle}</span>
        </div>
        <a
          href={buildWhatsAppUrl(item.whatsappMsg)}
          target="_blank"
          rel="noopener noreferrer"
          data-pendente="whatsapp"
        >
          Quero
        </a>
      </figcaption>
    </figure>
  );

  return (
    <section className="galeria cena" id="galeria">
      <div className="wrap">
        <div className="cab">
          <div>
            <span className="ey">
              <svg>
                <use href="#estrela" />
              </svg>
              Galeria
            </span>
            <h2 className="t h-cena rv-t">
              Mais looks <em>Dulce.</em>
            </h2>
          </div>
          <p className="rv">
            Novas combinações e cores para usar por cima. Clique em qualquer foto para ampliar.
          </p>
        </div>

        <div className="gal-g4">{ROW_ONE_ITEMS.map(renderCard)}</div>
        <div className="gal-g3">{ROW_TWO_ITEMS.map(renderCard)}</div>
      </div>

      {selected && (
        <div
          className="gal-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} ${selected.emphasis}`}
          onClick={() => setSelected(null)}
        >
          <div className="gal-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gal-close"
              onClick={() => setSelected(null)}
              aria-label="Fechar visualização"
            >
              ×
            </button>
            <div className="gal-modal-img">
              <img src={selected.src} alt={selected.alt} referrerPolicy="no-referrer" />
            </div>
            <div className="gal-modal-bar">
              <div>
                <b>
                  {selected.title} <em>{selected.emphasis}</em>
                </b>
                <span>{selected.subtitle}</span>
              </div>
              <a
                className="btn btn-1 btn-sm"
                href={buildWhatsAppUrl(selected.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                data-pendente="whatsapp"
              >
                <svg>
                  <use href="#wa" />
                </svg>
                Quero este modelo
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
