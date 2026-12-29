"use client";

import { useId, type SVGProps } from "react";

/*!
HTML5 by W3C (CC-BY-3.0).

https://www.w3.org/html/logo/faq.html

HTML5 Logo by W3C. Original artwork at https://www.w3.org/html/logo/

Adapted and animated in the sketch style. Unofficial. No endorsement or trademark rights implied.

https://creativecommons.org/licenses/by/3.0/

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
export function SketchHTML5Logo({ size = 64, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  const id = useId();
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 64 64" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="HTML5" data-drawing="sketch-htmllogo" overflow="visible" {...props}>
      <metadata>{"HTML5 by W3C (CC-BY-3.0).\n\nhttps://www.w3.org/html/logo/faq.html\n\nHTML5 Logo by W3C. Original artwork at https://www.w3.org/html/logo/\n\nAdapted and animated in the sketch style. Unofficial. No endorsement or trademark rights implied.\n\nhttps://creativecommons.org/licenses/by/3.0/\n\nSick UI animation and React wrapper only\n\nMIT License\n\nCopyright (c) 2026 Sick UI contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE."}</metadata>
    <style>{`@media (prefers-reduced-motion:no-preference){
    svg[data-drawing="sketch-htmllogo"]:is(:root,:hover,:active,:is(a,button,summary,label,[role=button],[role=tab],[role^=menuitem],[role=option]):is(:hover,:focus-visible) *) [data-part]{animation:var(--play);transform-origin:var(--pivot)}
    @keyframes sick-sketch-htmllogo-0{0%{animation-timing-function:steps(1,end);transform:translate(0,0) rotate(0deg)}8.3%,50%,91.7%{animation-timing-function:steps(1,end);transform:translate(.3px,-.2px) rotate(.3deg)}16.7%,58.3%{animation-timing-function:steps(1,end);transform:translate(-.35px,.2px) rotate(-.3deg)}25%,66.7%{animation-timing-function:steps(1,end);transform:translate(.1px,.35px) rotate(.2deg)}33.3%,75%{animation-timing-function:steps(1,end);transform:translate(-.2px,-.35px) rotate(-.3deg)}41.7%,83.3%{animation-timing-function:steps(1,end);transform:translate(.35px,.1px) rotate(.25deg)}100%{transform:translate(0,0) rotate(0deg)}}
    [data-drawing="sketch-htmllogo"] [data-part="0"]{--play:sick-sketch-htmllogo-0 1545ms cubic-bezier(.34,.02,.24,1);--pivot:32px 34px}
    @keyframes sick-sketch-htmllogo-1{0%{animation-timing-function:cubic-bezier(.47,-.31,.45,3);transform:scale(1)}10%{animation-timing-function:cubic-bezier(.33,3,.71,1.51);transform:scale(1,.976)}41.33%{animation-timing-function:cubic-bezier(.38,-.46,.75,2.71);transform:scale(1)}51.33%{animation-timing-function:cubic-bezier(.12,1.95,0,.76);transform:scale(1,.972)}74%,100%{transform:scale(1)}}
    [data-drawing="sketch-htmllogo"] [data-part="1"]{--play:sick-sketch-htmllogo-1 1545ms linear;--pivot:32px 60px}
    @keyframes sick-sketch-htmllogo-2{0%{animation-timing-function:cubic-bezier(.48,.03,.72,-.21);transform:scale(1)}25.33%{transform:scale(.161,1)}26%{animation-timing-function:cubic-bezier(.33,.83,.65,.98);transform:scale(.06,1)}40%{animation-timing-function:cubic-bezier(.84,-.19,.25,.17);transform:scale(1.096,1)}46%{animation-timing-function:cubic-bezier(.17,-.85,0,1.57);transform:scale(.985,1)}57.33%,100%{transform:scale(1)}}
    [data-drawing="sketch-htmllogo"] [data-part="2"]{--play:sick-sketch-htmllogo-2 1545ms linear;--pivot:32px 32px}
    @keyframes sick-sketch-htmllogo-3{0%{animation-timing-function:cubic-bezier(.34,0,.67,.01);transform:scale(1);opacity:1}12%,43.33%{transform:scale(.8);opacity:0}44%{animation-timing-function:cubic-bezier(.17,.29,.43,.86);transform:scale(.1,1);opacity:1}52.67%{animation-timing-function:cubic-bezier(.24,3,.95,1.64);transform:scale(1.018,1)}61.33%{animation-timing-function:cubic-bezier(.09,1.33,0,.94);transform:scale(1.041,1)}100%{transform:scale(1);opacity:1}}
    [data-drawing="sketch-htmllogo"] [data-part="3"]{--play:sick-sketch-htmllogo-3 1545ms linear;--pivot:32px 20px}
    @keyframes sick-sketch-htmllogo-4{0%{animation-timing-function:cubic-bezier(.34,0,.67,.01);transform:scale(1);opacity:1}12%,59.33%{transform:scale(.8);opacity:0}60%{animation-timing-function:cubic-bezier(.13,.2,.41,.83);transform:scale(.1,1);opacity:1}67.33%{animation-timing-function:cubic-bezier(.24,2.95,.98,1.49);transform:scale(1.021,1)}76%{animation-timing-function:cubic-bezier(.15,1.35,.01,.93);transform:scale(1.055,1)}100%{transform:scale(1);opacity:1}}
    [data-drawing="sketch-htmllogo"] [data-part="4"]{--play:sick-sketch-htmllogo-4 1545ms linear;--pivot:32px 44px}
    @keyframes sick-sketch-htmllogo-5{0%{animation-timing-function:cubic-bezier(.34,0,.67,.01);transform:scale(1);opacity:1}12%,38%{transform:scale(.8);opacity:0}38.67%{animation-timing-function:cubic-bezier(.13,.2,.41,.83);transform:scale(.1,1);opacity:1}46%{animation-timing-function:cubic-bezier(.17,3,.82,2.39);transform:scale(1.003,1)}55.33%{animation-timing-function:cubic-bezier(.05,1.3,0,.97);transform:scale(1.03,1)}100%{transform:scale(1);opacity:1}}
    [data-drawing="sketch-htmllogo"] [data-part="5"]{--play:sick-sketch-htmllogo-5 1545ms linear;--pivot:32px 20px}
    @keyframes sick-sketch-htmllogo-6{0%{animation-timing-function:cubic-bezier(.34,0,.67,.01);transform:scale(1);opacity:1}12%,50%{transform:scale(.8);opacity:0}50.67%{animation-timing-function:cubic-bezier(.21,.46,.44,.97);transform:scale(1,.1);opacity:1}62.67%{animation-timing-function:cubic-bezier(.56,-.61,0,1.37);transform:scale(1,1.044)}84%{transform:scale(1)}100%{transform:scale(1);opacity:1}}
    [data-drawing="sketch-htmllogo"] [data-part="6"]{--play:sick-sketch-htmllogo-6 1545ms linear;--pivot:32px 35px}
    }`}</style>
    <g transform="translate(32 31) translate(-32 -32)"><filter id={"" + id + ""} colorInterpolationFilters="sRGB" x="-24%" y="-21%" width="148%" height="152%"><feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="3" seed="17" result="tooth"/><feDisplacementMap in="SourceGraphic" in2="tooth" scale=".94" xChannelSelector="R" yChannelSelector="G" result="ink"/><feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="3" seed="7"/><feColorMatrix values=".3 .6 .1 0 0  .3 .6 .1 0 0  .3 .6 .1 0 0  0 0 0 0 1" result="paper"/><feComposite in="ink" in2="paper" operator="arithmetic" k2=".97" k3=".215" k4="-.083"/><feComposite in2="ink" operator="in"/></filter><g filter={"url(#" + id + ")"}><g transform="translate(32 33) scale(.94) translate(-32 -32)"><g data-part="0"><g data-part="1"><path d="m56.69 4-4.5 50.39L31.97 60 11.8 54.4 7.31 4h49.38 0z" fill="#e44d26"/></g><g data-part="2"><path d="m32 55.72 16.34-4.53 3.84-43.07H32v47.6h0z" fill="#f16529"/></g><g data-part="3"><path d="m23.26 20.48H32V14.3H16.5l.15 1.66L18.17 33H32v-6.19h-8.18l-.56-6.33h0z" fill="#ebebeb"/></g><g data-part="4"><path d="m24.65 36.09h-6.21l.87 9.7 12.66 3.52.03-.01v-6.43l-.03.01-6.88-1.86-.44-4.93h0z" fill="#ebebeb"/></g><g data-part="5"><path d="m31.98 20.47v.01h14.93l.12-1.38.29-3.14.14-1.66H31.98v6.17h0z" fill="#fff"/></g><g data-part="6"><path d="m31.98 33h7.61l-.72 8.01-6.89 1.86v6.44l12.67-3.52.09-1.04 1.46-16.28.15-1.66H31.98V33h0z" fill="#fff"/></g></g></g></g></g>
    </svg>
  );
}
