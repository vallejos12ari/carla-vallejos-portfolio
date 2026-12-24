// Layered relief for the Sierra cover. Reuse the silhouettes across the shoreline.
export default function Landscape() {
  return (
    <svg className="sierra-landscape" viewBox="0 0 1440 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <path id="fir" d="M0 0 -5 17 -2 15 -10 30 -5 28 -14 43 -8 41 -19 60 -11 57 -23 77 -2 74 -2 82 2 82 2 74 23 77 11 57 19 60 8 41 14 43 5 28 10 30 2 15 5 17Z" />
        <g id="grove">
          <use href="#fir" transform="translate(0 12) scale(.6 .85)" />
          <use href="#fir" transform="translate(19 30) scale(.6)" />
          <use href="#fir" transform="translate(32 -16) scale(.75 1.2)" />
          <use href="#fir" transform="translate(50 13) scale(.65 .88)" />
          <use href="#fir" transform="translate(65 41) scale(.55)" />
          <use href="#fir" transform="translate(81 5) scale(.68 .98)" />
        </g>
        <g id="forest-edge">
          <use href="#grove" />
          <use href="#grove" transform="translate(170 16) scale(-.86 .8)" />
          <use href="#grove" x="180" y="6" />
          <use href="#grove" transform="translate(340 -5) scale(-.9 1.1)" />
          <use href="#grove" x="354" />
        </g>
        <linearGradient id="water" x2="0" y2="1">
          <stop stopColor="var(--water)" />
          <stop offset="1" stopColor="var(--background)" />
        </linearGradient>
      </defs>
      <circle fill="var(--sun)" cx="712" cy="145" r="68" />
      <path fill="var(--ridge-far)" d="M0 44 159 106 249 68 318 114 339 108 370 119 405 111 480 154 522 157 558 146 577 152 604 144 688 186 823 146 862 158 935 111 987 131 1045 81 1074 85 1177 30 1230 53 1286 26 1440 80V260H0Z" />
      <path fill="var(--ridge-mid)" d="M0 24 72 38 195 99 219 95 282 121 322 113 371 145 423 151 494 189 615 198 695 219 820 184 888 183 992 147 1065 119 1129 123 1232 74 1254 78 1370 27 1440 20V260H0Z" />
      <path fill="var(--ridge-near)" d="M0 73Q110 82 169 120T349 174Q417 211 500 210L657 236H841Q930 194 1054 179T1248 110L1440 66V264H0Z" />
      <path fill="url(#water)" d="M0 236H1440V340H0Z" />
      <path fill="var(--sun)" opacity=".8" d="M651 240h113l-45 3h-42Zm21 7h80l-28 2h-35Zm-28 10 107-2-47 4Zm38 10h54l-19 3Zm19 13h48l-52 2Z" />
      <g fill="var(--forest)">
        <use href="#forest-edge" transform="translate(-20 55) skewY(16)" />
        <use href="#forest-edge" transform="translate(368 183) skewY(10) scale(.5)" />
        <path d="M0 119Q213 202 365 222L604 260 416 263 198 297 0 302Z" />
        <use href="#forest-edge" transform="translate(1436 50) scale(-1 1) skewY(15)" />
        <use href="#forest-edge" transform="translate(1082 179) scale(-.5 .5) skewY(13)" />
        <path d="M1440 113 1097 211 835 267Q1086 261 1219 303L1440 332Z" />
      </g>
      <g fill="var(--pines)">
        <use href="#forest-edge" transform="translate(0 117) scale(1.22 1.6) skewY(8)" />
        <use href="#forest-edge" transform="translate(1454 130) scale(-1.34 1.64) skewY(6)" />
        <path d="M0 190Q161 236 346 275T627 340H0ZM1440 192 1222 270Q1090 282 808 340H1440Z" />
      </g>
      <path d="M772 70q10-3 16 4 4-10 15-12m-53-20q6-2 11 3 3-6 10-7m49 52q6-2 11 3 3-7 10-7" fill="none" stroke="var(--foreground)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
