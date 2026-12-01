import {CORSET_PIECES, buildWhatsAppUrl} from '../data/catalog';

interface CollectionStageProps {
  onNavigate?: (selector: string) => void;
}

export function CollectionStage({onNavigate}: CollectionStageProps) {
  return (
    <section className="colecao" id="colecao">
      <div className="wrap c3-cab">
        <span className="ey">
          <svg>
            <use href="#estrela" />
          </svg>
          Linha Luna Corset
        </span>
        <h2 className="t h-cena rv-t">
          Escolha a sua <em>cor.</em>
        </h2>
        <p className="rv">Cinco cores. A mesma estrutura.</p>
      </div>

      <div className="c3-trilho">
        {/* Sticky central photo & color-transition stage (active on desktop >=901px via .gs-d) */}
        <div className="c3-camada" aria-hidden="true">
          <div className="c3-palco">
            <div className="c3-fs">
              {CORSET_PIECES.map((piece) => (
                <div className="c3-f" key={`stage-${piece.id}`}>
                  <img
                    src={piece.image}
                    alt=""
                    referrerPolicy="no-referrer"
                    style={piece.objectPosition ? {objectPosition: piece.objectPosition} : undefined}
                  />
                  <span className="selo selo-pre">
                    <svg>
                      <use href="#estrela" />
                    </svg>
                    Pré-venda
                  </span>
                </div>
              ))}
            </div>
            <ol className="c3-nav">
              {CORSET_PIECES.map((piece, idx) => (
                <li key={`nav-${piece.id}`} className={idx === 0 ? 'on' : undefined}>
                  {piece.name}
                </li>
              ))}
            </ol>
            <div className="c3-noite" />
          </div>
        </div>

        {CORSET_PIECES.map((piece) => (
          <article
            key={piece.id}
            className={`peca${piece.isLight ? ' claro' : ''}`}
            id={piece.id}
            style={{['--pbg' as string]: piece.bg}}
            data-bg={piece.bg}
          >
            <div className="pc-esq">
              <span className="ey">Corset</span>
              <h3 className="t pc-nm">{piece.name}</h3>
              <p className="pc-frase">{piece.phrase}</p>
            </div>

            <div className="pc-foto">
              <img
                src={piece.image}
                width={1200}
                height={piece.id === 'blush' ? 1600 : piece.id === 'ivory' ? 1500 : 1607}
                loading="lazy"
                referrerPolicy="no-referrer"
                alt={piece.alt}
                style={piece.objectPosition ? {objectPosition: piece.objectPosition} : undefined}
              />
              <span className="selo selo-pre">
                <svg>
                  <use href="#estrela" />
                </svg>
                Pré-venda
              </span>
            </div>

            <div className="pc-dir">
              <div className="cores">
                {CORSET_PIECES.map((swatch) => (
                  <a
                    key={`${piece.id}-swatch-${swatch.id}`}
                    href={`#${swatch.id}`}
                    title={`Ver Corset ${swatch.name}`}
                    aria-label={`Ver Corset ${swatch.name}`}
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate(`#${swatch.id}`);
                      }
                    }}
                    style={{display: 'inline-flex', alignItems: 'center'}}
                  >
                    <i
                      className={swatch.id === piece.id ? 'on' : undefined}
                      style={{background: swatch.swatchColor}}
                    />
                  </a>
                ))}
                <span>{piece.name}</span>
              </div>

              <dl className="ficha">
                <div>
                  <dt>Tecido</dt>
                  <dd className="pend" data-pendente="tecido">
                    {piece.fabric}
                  </dd>
                </div>
                <div>
                  <dt>Preço de lançamento</dt>
                  <dd className="pend" data-pendente="preco">
                    {piece.price}
                  </dd>
                </div>
                <div>
                  <dt>Prazo</dt>
                  <dd>{piece.leadTime}</dd>
                </div>
              </dl>

              <a
                className={`btn ${piece.buttonVariant}`}
                href={buildWhatsAppUrl(piece.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                data-pendente="whatsapp"
                data-msg={piece.whatsappMsg}
              >
                <svg>
                  <use href="#wa" />
                </svg>
                Encomendar o {piece.name}
              </a>
            </div>
          </article>
        ))}

        <div className="c3-fim" aria-hidden="true" />
      </div>
    </section>
  );
}
