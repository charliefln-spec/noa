import {useState} from 'react';
import {buildWhatsAppUrl} from '../data/catalog';

function formatMeasurement(val: string): string {
  const trimmed = val.trim();
  return trimmed ? trimmed.replace('.', ',') : '__';
}

export function MeasurementGuide() {
  const [piece, setPiece] = useState('Corset Noir');
  const [bust, setBust] = useState('');
  const [underbust, setUnderbust] = useState('');
  const [waist, setWaist] = useState('');

  const intro = piece
    ? `Quero encomendar o ${piece}.`
    : 'Ainda estou escolhendo o corset.';

  const message = `Oi! ${intro} Minhas medidas: busto ${formatMeasurement(bust)} cm, abaixo do busto ${formatMeasurement(underbust)} cm, cintura ${formatMeasurement(waist)} cm.`;

  return (
    <section className="cena" id="como-encomendar">
      <div className="wrap">
        <div className="cab">
          <div>
            <span className="ey">
              <svg>
                <use href="#estrela" />
              </svg>
              Como encomendar
            </span>
            <h2 className="t h-cena rv-t">
              Seu corset em <em>três passos.</em>
            </h2>
          </div>
          <p className="rv">Você só paga depois que eu confirmar o seu tamanho.</p>
        </div>

        <div className="passos">
          <i className="fio" aria-hidden="true" />
          <div className="passo">
            <svg className="st" viewBox="-6 -16 12 32" aria-hidden="true">
              <path d="M0-16Q.9-1.6 6 0Q.9 1.6 0 16Q-.9 1.6-6 0Q-.9-1.6 0-16Z" />
            </svg>
            <b>Escolha a peça e a cor.</b>
            <span>Luna, Noir, Rouge, Blush, Ivory ou o poá.</span>
          </div>
          <div className="passo">
            <svg className="st" viewBox="-6 -16 12 32" aria-hidden="true">
              <path d="M0-16Q.9-1.6 6 0Q.9 1.6 0 16Q-.9 1.6-6 0Q-.9-1.6 0-16Z" />
            </svg>
            <b>Me mande três medidas.</b>
            <span>Eu confirmo o seu tamanho antes de qualquer pagamento.</span>
          </div>
          <div className="passo">
            <svg className="st" viewBox="-6 -16 12 32" aria-hidden="true">
              <path d="M0-16Q.9-1.6 6 0Q.9 1.6 0 16Q-.9 1.6-6 0Q-.9-1.6 0-16Z" />
            </svg>
            <b>Garanta com o sinal.</b>
            <span>
              Sua peça entra na produção e chega em{' '}
              <span className="pend" data-pendente="prazo">
                prazo a confirmar com ela
              </span>
              .
            </span>
          </div>
        </div>

        <p className="expect rv">
          Pagamento:{' '}
          <span className="pend" data-pendente="pagamento">
            sinal, restante e formas (PIX, cartão, parcelas) a confirmar com ela
          </span>
        </p>

        <div className="med" id="medidas">
          <div className="med-des">
            <svg
              viewBox="0 0 400 380"
              aria-label="Desenho de um corset com as três medidas: busto, abaixo do busto e cintura"
              role="img"
            >
              <g
                fill="none"
                stroke="rgba(239,227,208,.55)"
                strokeWidth="1.2"
                strokeLinejoin="round"
              >
                <path d="M70 80 Q115 48 160 86 Q205 48 250 80 C246 150 222 200 224 242 C226 280 242 310 246 340 Q160 362 74 340 C78 310 94 280 96 242 C98 200 74 150 70 80Z" />
                <path
                  d="M110 70 C112 160 118 220 116 345 M135 76 C136 170 138 230 138 350 M160 86 V354 M185 76 C184 170 182 230 182 350 M210 70 C208 160 202 220 204 345"
                  stroke="rgba(239,227,208,.25)"
                />
              </g>
              <g fill="none" stroke="#C9A46A" strokeWidth="1.3" strokeDasharray="4 4">
                <path d="M44 104 Q160 130 276 104" />
                <path d="M58 162 Q160 182 262 162" />
                <path d="M82 244 Q160 262 238 244" />
              </g>
              <g fill="#C9A46A">
                <circle cx="276" cy="104" r="2.5" />
                <circle cx="262" cy="162" r="2.5" />
                <circle cx="238" cy="244" r="2.5" />
              </g>
              <g stroke="rgba(201,164,106,.5)" strokeWidth="1">
                <path d="M280 104H300M266 162H300M242 244H300" />
              </g>
              <g fontFamily="Jost,sans-serif" fontSize="13" letterSpacing="2.4" fill="#EFE3D0">
                <text x="306" y="108">
                  BUSTO
                </text>
                <text x="306" y="158">
                  ABAIXO
                </text>
                <text x="306" y="175">
                  DO BUSTO
                </text>
                <text x="306" y="248">
                  CINTURA
                </text>
              </g>
            </svg>
          </div>

          <div className="med-tx">
            <span className="ey">
              <svg>
                <use href="#estrela" />
              </svg>
              Guia de medidas
            </span>
            <h3 className="t h-cena rv-t">
              Pegue uma <em>fita métrica.</em>
            </h3>
            <p>Leva dois minutos. Meça sem apertar, de pé, respirando normal.</p>

            <ul className="medidas">
              <li>
                <b>Busto:</b> em volta da parte mais cheia do peito.
              </li>
              <li>
                <b>Abaixo do busto:</b> logo embaixo do peito, onde fica o elástico do sutiã.
              </li>
              <li>
                <b>Cintura:</b> na parte mais fina do tronco, acima do umbigo.
              </li>
            </ul>

            <p className="dica">Ficou entre dois tamanhos? Me manda as medidas que eu te digo qual.</p>
            <p className="tabela">
              Tabela de tamanhos:{' '}
              <span className="pend" data-pendente="tabela">
                a confirmar com ela (tamanhos e medidas em cm, ou sob medida)
              </span>
            </p>

            <form className="form-med" id="form-med" onSubmit={(e) => e.preventDefault()}>
              <label className="full">
                Peça
                <select
                  id="m-peca"
                  value={piece}
                  onChange={(e) => setPiece(e.target.value)}
                >
                  <option value="Corset Luna">Corset Luna</option>
                  <option value="Corset Noir">Corset Noir</option>
                  <option value="Corset Rouge">Corset Rouge</option>
                  <option value="Corset Blush">Corset Blush</option>
                  <option value="Corset Ivory">Corset Ivory</option>
                  <option value="corset de poá">Corset de poá</option>
                  <option value="">Ainda não sei</option>
                </select>
              </label>

              <label className="campo-cm">
                Busto
                <input
                  id="m-busto"
                  type="number"
                  inputMode="decimal"
                  min={50}
                  max={160}
                  step={0.5}
                  placeholder="00"
                  value={bust}
                  onChange={(e) => setBust(e.target.value)}
                />
                <i>cm</i>
              </label>

              <label className="campo-cm">
                Abaixo do busto
                <input
                  id="m-abaixo"
                  type="number"
                  inputMode="decimal"
                  min={50}
                  max={160}
                  step={0.5}
                  placeholder="00"
                  value={underbust}
                  onChange={(e) => setUnderbust(e.target.value)}
                />
                <i>cm</i>
              </label>

              <label className="campo-cm">
                Cintura
                <input
                  id="m-cintura"
                  type="number"
                  inputMode="decimal"
                  min={40}
                  max={160}
                  step={0.5}
                  placeholder="00"
                  value={waist}
                  onChange={(e) => setWaist(e.target.value)}
                />
                <i>cm</i>
              </label>
            </form>

            <a
              className="btn btn-2"
              id="bt-medidas"
              href={buildWhatsAppUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              data-pendente="whatsapp"
            >
              <svg>
                <use href="#wa" />
              </svg>
              Mandar minhas medidas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
