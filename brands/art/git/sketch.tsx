"use client";

import { useId, type SVGProps } from "react";

/*!
Git by Jason Long (CC-BY-3.0).

https://git-scm.com/community/logos

Git and the Git logo are trademarks of Software Freedom Conservancy, Inc. Use only to identify Git. See https://git-scm.com/about/trademark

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
export function SketchGitLogo({ size = 64, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  const id = useId();
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 64 64" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Git" data-drawing="sketch-gitlogo" overflow="visible" {...props}>
      <metadata>{"Git by Jason Long (CC-BY-3.0).\n\nhttps://git-scm.com/community/logos\n\nGit and the Git logo are trademarks of Software Freedom Conservancy, Inc. Use only to identify Git. See https://git-scm.com/about/trademark\n\nAdapted and animated in the sketch style. Unofficial. No endorsement or trademark rights implied.\n\nhttps://creativecommons.org/licenses/by/3.0/\n\nSick UI animation and React wrapper only\n\nMIT License\n\nCopyright (c) 2026 Sick UI contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE."}</metadata>
    <style>{`@media (prefers-reduced-motion:no-preference){
    svg[data-drawing="sketch-gitlogo"]:is(:root,:hover,:active,:is(a,button,summary,label,[role=button],[role=tab],[role^=menuitem],[role=option]):is(:hover,:focus-visible) *) [data-part]{animation:var(--play);transform-origin:var(--pivot)}
    @keyframes sick-sketch-gitlogo-0{0%{animation-timing-function:steps(1,end);transform:translate(0,0) rotate(0deg)}7.7%,46.2%,84.6%{animation-timing-function:steps(1,end);transform:translate(.1px,.35px) rotate(.2deg)}15.4%,53.8%,92.3%{animation-timing-function:steps(1,end);transform:translate(-.2px,-.35px) rotate(-.3deg)}23.1%,61.5%{animation-timing-function:steps(1,end);transform:translate(.35px,.1px) rotate(.25deg)}30.8%,69.2%{animation-timing-function:steps(1,end);transform:translate(.3px,-.2px) rotate(.3deg)}38.5%,76.9%{animation-timing-function:steps(1,end);transform:translate(-.35px,.2px) rotate(-.3deg)}100%{transform:translate(0,0) rotate(0deg)}}
    [data-drawing="sketch-gitlogo"] [data-part="0"]{--play:sick-sketch-gitlogo-0 1597ms cubic-bezier(.34,.02,.24,1);--pivot:32px 34px}
    @keyframes sick-sketch-gitlogo-1{0%{animation-timing-function:cubic-bezier(.62,-.05,.38,1.05);transform:scale(1)}8.39%{animation-timing-function:cubic-bezier(.38,2.9,1,.71);transform:scale(.94)}34.84%,100%{transform:scale(1)}76.13%{animation-timing-function:cubic-bezier(.19,1.53,.31,2.96);transform:scale(1.004)}84.52%{animation-timing-function:cubic-bezier(.18,1.27,.16,.96);transform:scale(1.023)}}
    [data-drawing="sketch-gitlogo"] [data-part="1"]{--play:sick-sketch-gitlogo-1 1597ms linear;--pivot:32px 32px}
    @keyframes sick-sketch-gitlogo-2{0%{animation-timing-function:cubic-bezier(.56,.04,.74,-.25);stroke-dashoffset:0;opacity:1}12.9%{stroke-dashoffset:.642}13.55%{animation-timing-function:cubic-bezier(0,1.37,.43,.93);stroke-dashoffset:.817;opacity:1}15.48%{stroke-dashoffset:1.02;opacity:0}20.64%{animation-timing-function:cubic-bezier(0,1.37,.44,.92);stroke-dashoffset:1.02;opacity:0}22.58%{animation-timing-function:cubic-bezier(.51,.11,.29,1.09);stroke-dashoffset:.997;opacity:1}31.61%{animation-timing-function:cubic-bezier(.68,-.03,.81,.7);stroke-dashoffset:.693}41.29%{animation-timing-function:cubic-bezier(.17,1.34,.2,.94);stroke-dashoffset:.218}63.87%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:1}}
    [data-drawing="sketch-gitlogo"] [data-part="2"]{--play:sick-sketch-gitlogo-2 1597ms linear;--pivot:28.35px 28.3px}
    @keyframes sick-sketch-gitlogo-3{0%{animation-timing-function:cubic-bezier(.68,.04,.77,-.27);stroke-dashoffset:0;opacity:1}10.32%{animation-timing-function:cubic-bezier(.35,.25,.69,.58);stroke-dashoffset:.302}12.26%{animation-timing-function:cubic-bezier(0,1.37,.43,.93);stroke-dashoffset:.786;opacity:1}14.19%{stroke-dashoffset:1.02;opacity:0}52.26%{animation-timing-function:cubic-bezier(0,1.37,.44,.92);stroke-dashoffset:1.02;opacity:0}54.19%{animation-timing-function:cubic-bezier(.65,.03,.79,.73);stroke-dashoffset:.997;opacity:1}61.29%{animation-timing-function:cubic-bezier(.18,1.31,.22,.95);stroke-dashoffset:.278}76.77%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:1}}
    [data-drawing="sketch-gitlogo"] [data-part="3"]{--play:sick-sketch-gitlogo-3 1597ms linear;--pivot:38.1px 26.4px}
    @keyframes sick-sketch-gitlogo-4{0%{animation-timing-function:cubic-bezier(.45,.03,.71,-.22);transform:scale(1)}12.9%{transform:scale(.01)}29.68%{animation-timing-function:cubic-bezier(.33,.98,.65,1);transform:scale(.01)}37.42%{animation-timing-function:cubic-bezier(.38,.98,.36,1.36);transform:scale(1.35)}42.58%{animation-timing-function:cubic-bezier(.2,2.99,.06,.53);transform:scale(.985)}52.26%,100%{transform:scale(1)}}
    [data-drawing="sketch-gitlogo"] [data-part="4"]{--play:sick-sketch-gitlogo-4 1597ms linear;--pivot:32.3px 20.6px}
    @keyframes sick-sketch-gitlogo-5{0%{animation-timing-function:cubic-bezier(.42,.02,.7,-.19);transform:scale(1)}10.32%{animation-timing-function:cubic-bezier(0,1.37,.43,.93);transform:scale(.221)}12.26%{transform:scale(.01)}46.45%{animation-timing-function:cubic-bezier(.33,.98,.65,1);transform:scale(.01)}54.19%{animation-timing-function:cubic-bezier(.38,.98,.36,1.36);transform:scale(1.35)}59.36%{animation-timing-function:cubic-bezier(.2,2.99,.06,.53);transform:scale(.985)}69.03%,100%{transform:scale(1)}}
    [data-drawing="sketch-gitlogo"] [data-part="5"]{--play:sick-sketch-gitlogo-5 1597ms linear;--pivot:32.3px 43.9px}
    @keyframes sick-sketch-gitlogo-6{0%{animation-timing-function:cubic-bezier(.36,.01,.68,-.14);transform:scale(1)}8.39%{animation-timing-function:cubic-bezier(.62,1.27,0,.96);transform:scale(.4)}11.61%{transform:scale(.01)}64.52%{animation-timing-function:cubic-bezier(.33,.98,.65,1);transform:scale(.01)}72.26%{animation-timing-function:cubic-bezier(.36,.83,.37,1.35);transform:scale(1.4)}77.42%{animation-timing-function:cubic-bezier(.13,2.19,0,.73);transform:scale(.974)}92.9%,100%{transform:scale(1)}}
    [data-drawing="sketch-gitlogo"] [data-part="6"]{--play:sick-sketch-gitlogo-6 1597ms linear;--pivot:43.9px 32.2px}
    }`}</style>
    <g transform="translate(32 31.25) translate(-32 -32)"><filter id={"" + id + ""} colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="150%"><feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="3" seed="17" result="tooth"/><feDisplacementMap in="SourceGraphic" in2="tooth" scale=".94" xChannelSelector="R" yChannelSelector="G" result="ink"/><feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="3" seed="7"/><feColorMatrix values=".3 .6 .1 0 0  .3 .6 .1 0 0  .3 .6 .1 0 0  0 0 0 0 1" result="paper"/><feComposite in="ink" in2="paper" operator="arithmetic" k2=".97" k3=".215" k4="-.083"/><feComposite in2="ink" operator="in"/></filter><g filter={"url(#" + id + ")"}><g transform="translate(32 33) scale(.94) translate(-32 -32)"><g data-part="0"><g data-part="1"><g transform="translate(32 32) rotate(45)"><rect x="-20.85" y="-20.85" width="41.7" height="41.7" rx="3.6" fill="#f03c2e"/></g></g><g data-part="2"><path d="m24.4 12.7 7.9 7.9v23.3" fill="none" stroke="#fff" strokeWidth="3.6" pathLength="1" strokeDasharray="1.02 3"/></g><g data-part="3"><path d="M32.3 20.6L43.9 32.2" fill="none" stroke="#fff" strokeWidth="3.6" pathLength="1" strokeDasharray="1.02 3"/></g><g data-part="4"><ellipse cx="32.3" cy="20.6" rx="4.3" ry="4.3" fill="#fff"/></g><g data-part="5"><ellipse cx="32.3" cy="43.9" rx="4.3" ry="4.3" fill="#fff"/></g><g data-part="6"><ellipse cx="43.9" cy="32.2" rx="4.3" ry="4.3" fill="#fff"/></g></g></g></g></g>
    </svg>
  );
}
