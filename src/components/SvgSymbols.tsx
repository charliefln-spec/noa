export function SvgSpriteSymbols() {
  return (
    <svg width="0" height="0" style={{position: 'absolute'}} aria-hidden="true">
      <defs>
        <symbol id="estrela" viewBox="-6 -16 12 32">
          <path d="M0-16Q.9-1.6 6 0Q.9 1.6 0 16Q-.9 1.6-6 0Q-.9-1.6 0-16Z" />
        </symbol>
        <symbol id="dc" viewBox="0 0 230 252">
          <g className="dc">
            <path d="M36 30h9v140h-9z" />
            <path d="M24 29.2h34v1.6H24z M24 169.2h34v1.6H24z" />
            <path d="M45 29.2C107 29.2 141 62 141 100C141 138 107 170.8 45 170.8V169.2C96 169.2 125.5 138 125.5 100C125.5 62 96 30.8 45 30.8Z" />
            <path
              style={{stroke: 'var(--logo-bg)', strokeWidth: 5, paintOrder: 'stroke'}}
              d="M190 94C177 84 163 80 148 80C109 80 78 111 78 150C78 189 109 220 148 220C167 220 183 213 195 202L193.8 200.9C182.5 211 169 218.4 153 218.4C118.5 218.4 94 189 94 150C94 111 118.5 81.6 153 81.6C165.5 81.6 177 85.5 188.8 95.2Z"
            />
            <path d="M188.4 93.4h1.6v17h-1.6z" />
            <use href="#estrela" x="34.5" y="-2" width="12" height="28" />
            <use href="#estrela" x="142" y="226" width="12" height="26" />
          </g>
        </symbol>
        <symbol id="wa" viewBox="0 0 24 24">
          <path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.8Z" />
          <path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.6l1.2-1.2 1.8.8" />
        </symbol>
      </defs>
    </svg>
  );
}

export function BarbatanasSvg() {
  return (
    <svg className="barbatanas" viewBox="0 0 600 900" preserveAspectRatio="none" aria-hidden="true">
      <path vectorEffect="non-scaling-stroke" d="M40 0C40 300 150 400 150 450S40 600 40 900" />
      <path vectorEffect="non-scaling-stroke" d="M110 0C110 300 195 400 195 450S110 600 110 900" />
      <path vectorEffect="non-scaling-stroke" d="M180 0C180 300 240 400 240 450S180 600 180 900" />
      <path vectorEffect="non-scaling-stroke" d="M250 0C250 300 280 400 280 450S250 600 250 900" />
      <path vectorEffect="non-scaling-stroke" d="M320 0V900" />
      <path vectorEffect="non-scaling-stroke" d="M390 0C390 300 360 400 360 450S390 600 390 900" />
      <path vectorEffect="non-scaling-stroke" d="M460 0C460 300 405 400 405 450S460 600 460 900" />
      <path vectorEffect="non-scaling-stroke" d="M530 0C530 300 450 400 450 450S530 600 530 900" />
    </svg>
  );
}
