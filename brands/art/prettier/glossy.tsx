"use client";

import type { SVGProps } from "react";

/*!
Prettier by James Long (MIT).

https://github.com/prettier/prettier-logo/blob/master/LICENSE

Based on the Prettier logo repository.

Adapted and animated in the glossy style. Unofficial. No endorsement or trademark rights implied.

Copyright 2017 James Long

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

Sick UI animation and React wrapper only

MIT License

Copyright (c) 2026 Sick UI contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
export function GlossyPrettierLogo({ size = 64, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 64 64" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Prettier" data-drawing="glossy-prettierlogo" overflow="visible" {...props}>
      <metadata>{"Prettier by James Long (MIT).\n\nhttps://github.com/prettier/prettier-logo/blob/master/LICENSE\n\nBased on the Prettier logo repository.\n\nAdapted and animated in the glossy style. Unofficial. No endorsement or trademark rights implied.\n\nCopyright 2017 James Long\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the \"Software\"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.\n\nSick UI animation and React wrapper only\n\nMIT License\n\nCopyright (c) 2026 Sick UI contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE."}</metadata>
    <style>{`@media (prefers-reduced-motion:no-preference){
    svg[data-drawing="glossy-prettierlogo"]:is(:root,:hover,:active,:is(a,button,summary,label,[role=button],[role=tab],[role^=menuitem],[role=option]):is(:hover,:focus-visible) *) [data-part]{animation:var(--play);transform-origin:var(--pivot)}
    @keyframes sick-glossy-prettierlogo-0{0%{animation-timing-function:cubic-bezier(.77,-.17,.27,1.16);transform:translate(0,0)}19.39%{transform:translate(6px,0)}28.48%{animation-timing-function:cubic-bezier(.32,.96,.63,1.01);transform:translate(6px,0)}35.15%{animation-timing-function:cubic-bezier(.18,1.82,0,.8);transform:translate(-.96px,0)}52.73%,100%{transform:translate(0,0)}}
    [data-drawing="glossy-prettierlogo"] [data-part="0"]{--play:sick-glossy-prettierlogo-0 1650ms linear;--pivot:32.003px 5.333px}
    @keyframes sick-glossy-prettierlogo-1{0%{animation-timing-function:cubic-bezier(.9,-.11,.57,.48);transform:translate(0,0)}13.94%{animation-timing-function:cubic-bezier(.1,1.31,0,.94);transform:translate(-4.7px,0)}32.12%{animation-timing-function:cubic-bezier(0,-.3,.22,1.74);transform:translate(-5px,0)}40.61%{animation-timing-function:cubic-bezier(0,3,.71,3);transform:translate(.01px,0)}43.64%{transform:translate(-.02px,0)}100%{transform:translate(0,0)}}
    [data-drawing="glossy-prettierlogo"] [data-part="1"]{--play:sick-glossy-prettierlogo-1 1650ms linear;--pivot:32.004px 10.666px}
    @keyframes sick-glossy-prettierlogo-2{0%{animation-timing-function:cubic-bezier(.62,.03,.72,-.23);transform:translate(0,0)}12.12%{animation-timing-function:cubic-bezier(.12,1.37,.1,.92);transform:translate(5.77px,0)}35.76%{animation-timing-function:cubic-bezier(.08,-.08,.24,1.25);transform:translate(9px,0)}43.03%{animation-timing-function:cubic-bezier(.2,2.16,0,.69);transform:translate(-1.13px,0)}56.36%,100%{transform:translate(0,0)}}
    [data-drawing="glossy-prettierlogo"] [data-part="2"]{--play:sick-glossy-prettierlogo-2 1650ms linear;--pivot:32.004px 15.999px}
    @keyframes sick-glossy-prettierlogo-3{0%{animation-timing-function:cubic-bezier(.77,-.2,.11,1.22);transform:translate(0,0)}26.67%{transform:translate(3px,0)}39.39%{animation-timing-function:cubic-bezier(.05,-.37,.19,1.8);transform:translate(3px,0)}48.48%{transform:translate(.05px,0)}100%{transform:translate(0,0)}}
    [data-drawing="glossy-prettierlogo"] [data-part="3"]{--play:sick-glossy-prettierlogo-3 1650ms linear;--pivot:32.003px 21.333px}
    @keyframes sick-glossy-prettierlogo-4{0%{animation-timing-function:cubic-bezier(.74,.02,.71,-.2);transform:translate(0,0)}13.94%{animation-timing-function:cubic-bezier(.1,1.36,.02,.93);transform:translate(-4.94px,0)}43.03%{animation-timing-function:cubic-bezier(.1,-.31,.17,1.16);transform:translate(-7px,0)}50.3%{animation-timing-function:cubic-bezier(.16,1.89,0,.77);transform:translate(1.05px,0)}67.27%,100%{transform:translate(0,0)}}
    [data-drawing="glossy-prettierlogo"] [data-part="4"]{--play:sick-glossy-prettierlogo-4 1650ms linear;--pivot:32.003px 26.666px}
    @keyframes sick-glossy-prettierlogo-5{0%{animation-timing-function:cubic-bezier(.73,.03,.73,-.24);transform:translate(0,0)}14.54%{animation-timing-function:cubic-bezier(.1,1.37,.02,.93);transform:translate(5.48px,0)}44.24%{transform:translate(8px,0)}47.27%{animation-timing-function:cubic-bezier(.32,.96,.63,1.01);transform:translate(8px,0)}53.94%{animation-timing-function:cubic-bezier(.18,1.85,0,.79);transform:translate(-1.28px,0)}70.91%,100%{transform:translate(0,0)}}
    [data-drawing="glossy-prettierlogo"] [data-part="5"]{--play:sick-glossy-prettierlogo-5 1650ms linear;--pivot:32.004px 31.998px}
    @keyframes sick-glossy-prettierlogo-6{0%{animation-timing-function:cubic-bezier(.88,-.23,.22,1.2);transform:translate(0,0)}26.67%{transform:translate(-3px,0)}50.91%{animation-timing-function:cubic-bezier(.42,1.84,.85,1.01);transform:translate(-3px,0)}60%{transform:translate(-.07px,0)}100%{transform:translate(0,0)}}
    [data-drawing="glossy-prettierlogo"] [data-part="6"]{--play:sick-glossy-prettierlogo-6 1650ms linear;--pivot:32.004px 37.332px}
    @keyframes sick-glossy-prettierlogo-7{0%{animation-timing-function:cubic-bezier(.84,.02,.72,-.19);transform:translate(0,0)}16.36%{animation-timing-function:cubic-bezier(.07,1.34,0,.95);transform:translate(4.46px,0)}54.55%{animation-timing-function:cubic-bezier(.01,-.34,.23,1.72);transform:translate(6px,0)}63.03%{animation-timing-function:cubic-bezier(.27,3,.35,3);transform:translate(-.06px,0)}66.06%{transform:translate(.04px,0)}100%{transform:translate(0,0)}}
    [data-drawing="glossy-prettierlogo"] [data-part="7"]{--play:sick-glossy-prettierlogo-7 1650ms linear;--pivot:32.004px 42.665px}
    @keyframes sick-glossy-prettierlogo-8{0%{animation-timing-function:cubic-bezier(.77,.04,.79,-.27);transform:translate(0,0)}16.36%{animation-timing-function:cubic-bezier(.11,1.36,.05,.93);transform:translate(-4.94px,0)}44.24%{transform:translate(-8px,0)}58.18%{animation-timing-function:cubic-bezier(.09,-.21,.2,1.2);transform:translate(-8px,0)}65.45%{animation-timing-function:cubic-bezier(.19,2,0,.76);transform:translate(1.1px,0)}80%,100%{transform:translate(0,0)}}
    [data-drawing="glossy-prettierlogo"] [data-part="8"]{--play:sick-glossy-prettierlogo-8 1650ms linear;--pivot:32.003px 47.998px}
    @keyframes sick-glossy-prettierlogo-9{0%{animation-timing-function:cubic-bezier(.83,.04,.76,-.25);transform:translate(0,0)}17.58%{animation-timing-function:cubic-bezier(.07,1.36,0,.93);transform:translate(2.82px,0)}61.21%{animation-timing-function:cubic-bezier(.29,-.21,.2,1.01);transform:translate(4px,0)}68.48%{animation-timing-function:cubic-bezier(.36,.87,0,1.3);transform:translate(-.64px,0)}76.97%,100%{transform:translate(0,0)}}
    [data-drawing="glossy-prettierlogo"] [data-part="9"]{--play:sick-glossy-prettierlogo-9 1650ms linear;--pivot:32.004px 53.331px}
    @keyframes sick-glossy-prettierlogo-10{0%{animation-timing-function:cubic-bezier(.83,.04,.78,-.27);transform:translate(0,0)}18.18%{animation-timing-function:cubic-bezier(.07,1.32,0,.96);transform:translate(-3.43px,0)}58.18%{transform:translate(-5px,0)}66.06%{animation-timing-function:cubic-bezier(.32,.96,.63,1.01);transform:translate(-5px,0)}72.73%{animation-timing-function:cubic-bezier(.16,1.74,0,.83);transform:translate(.8px,0)}91.52%,100%{transform:translate(0,0)}}
    [data-drawing="glossy-prettierlogo"] [data-part="10"]{--play:sick-glossy-prettierlogo-10 1650ms linear;--pivot:32.003px 58.663px}
    }`}</style>
    <g data-part="0"><g transform="translate(0)"><rect x="4" y="4" width="34.671" height="2.667" rx="1.1" fill="#56b3b4"/><rect x="41.337999999999994" y="4" width="18.668999999999997" height="2.667" rx="1.1" fill="#b4b9c1"/></g></g>
    <g data-part="1"><g transform="translate(0)"><rect x="4" y="9.333" width="10.668" height="2.667" rx="1.1" fill="#ea5e5e"/><rect x="17.335" y="9.333" width="29.336999999999996" height="2.667" rx="1.1" fill="#f7ba3e"/><rect x="49.339" y="9.333" width="10.668" height="2.667" rx="1.1" fill="#b4b9c1"/></g></g>
    <g data-part="2"><g transform="translate(0)"><rect x="4" y="14.666" width="21.336" height="2.667" rx="1.1" fill="#56b3b4"/><rect x="28.003" y="14.666" width="13.334999999999999" height="2.667" rx="1.1" fill="#bf85bf"/><rect x="44.004999999999995" y="14.666" width="5.334" height="2.667" rx="1.1" fill="#56b3b4"/><rect x="52.006" y="14.666" width="8.001" height="2.667" rx="1.1" fill="#b4b9c1"/></g></g>
    <g data-part="3"><g transform="translate(0)"><rect x="4" y="19.999000000000002" width="8.001" height="2.667" rx="1.1" fill="#f7ba3e"/><rect x="14.668" y="19.999000000000002" width="5.334" height="2.667" rx="1.1" fill="#56b3b4"/><rect x="22.668999999999997" y="19.999000000000002" width="10.668" height="2.667" rx="1.1" fill="#b4b9c1"/><rect x="36.004" y="19.999000000000002" width="16.002" height="2.667" rx="1.1" fill="#ea5e5e"/><rect x="54.672999999999995" y="19.999000000000002" width="5.334" height="2.667" rx="1.1" fill="#b4b9c1"/></g></g>
    <g data-part="4"><g transform="translate(0)"><rect x="4" y="25.332" width="16.002" height="2.667" rx="1.1" fill="#bf85bf"/><rect x="22.668999999999997" y="25.332" width="10.668" height="2.667" rx="1.1" fill="#b4b9c1"/><rect x="36.004" y="25.332" width="16.002" height="2.667" rx="1.1" fill="#f7ba3e"/><rect x="54.672999999999995" y="25.332" width="5.334" height="2.667" rx="1.1" fill="#b4b9c1"/></g></g>
    <g data-part="5"><g transform="translate(0)"><rect x="4" y="30.665" width="5.334" height="2.667" rx="1.1" fill="#ea5e5e"/><rect x="12.001" y="30.665" width="10.668" height="2.667" rx="1.1" fill="#f7ba3e"/><rect x="25.336" y="30.665" width="24.003" height="2.667" rx="1.1" fill="#56b3b4"/><rect x="52.006" y="30.665" width="8.001" height="2.667" rx="1.1" fill="#b4b9c1"/></g></g>
    <g data-part="6"><g transform="translate(0)"><rect x="4" y="35.998000000000005" width="13.334999999999999" height="2.667" rx="1.1" fill="#56b3b4"/><rect x="20.002" y="35.998000000000005" width="13.334999999999999" height="2.667" rx="1.1" fill="#ea5e5e"/><rect x="36.004" y="35.998000000000005" width="10.668" height="2.667" rx="1.1" fill="#bf85bf"/><rect x="49.339" y="35.998000000000005" width="10.668" height="2.667" rx="1.1" fill="#b4b9c1"/></g></g>
    <g data-part="7"><g transform="translate(0)"><rect x="4" y="41.331" width="5.334" height="2.667" rx="1.1" fill="#bf85bf"/><rect x="12.001" y="41.331" width="26.669999999999998" height="2.667" rx="1.1" fill="#f7ba3e"/><rect x="41.337999999999994" y="41.331" width="8.001" height="2.667" rx="1.1" fill="#b4b9c1"/><rect x="52.006" y="41.331" width="8.001" height="2.667" rx="1.1" fill="#b4b9c1"/></g></g>
    <g data-part="8"><g transform="translate(0)"><rect x="4" y="46.664" width="16.002" height="2.667" rx="1.1" fill="#bf85bf"/><rect x="22.668999999999997" y="46.664" width="8.001" height="2.667" rx="1.1" fill="#b4b9c1"/><rect x="33.336999999999996" y="46.664" width="26.669999999999998" height="2.667" rx="1.1" fill="#b4b9c1"/></g></g>
    <g data-part="9"><g transform="translate(0)"><rect x="4" y="51.997" width="8.001" height="2.667" rx="1.1" fill="#56b3b4"/><rect x="14.668" y="51.997" width="5.334" height="2.667" rx="1.1" fill="#f7ba3e"/><rect x="22.668999999999997" y="51.997" width="13.334999999999999" height="2.667" rx="1.1" fill="#b4b9c1"/><rect x="38.671" y="51.997" width="5.334" height="2.667" rx="1.1" fill="#b4b9c1"/><rect x="46.672" y="51.997" width="13.334999999999999" height="2.667" rx="1.1" fill="#b4b9c1"/></g></g>
    <g data-part="10"><g transform="translate(0)"><rect x="4" y="57.33" width="16.002" height="2.667" rx="1.1" fill="#ea5e5e"/><rect x="22.668999999999997" y="57.33" width="18.668999999999997" height="2.667" rx="1.1" fill="#b4b9c1"/><rect x="44.004999999999995" y="57.33" width="16.002" height="2.667" rx="1.1" fill="#b4b9c1"/></g></g>
    </svg>
  );
}
