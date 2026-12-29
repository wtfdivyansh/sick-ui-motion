"use client";

import { useId, type SVGProps } from "react";

/*!
Android™ robot by Google (CC-BY-3.0).

https://developer.android.com/distribute/marketing-tools/brand-guidelines

The Android robot is reproduced or modified from work created and shared by Google and used according to terms described in the Creative Commons 3.0 Attribution License. Android is a trademark of Google LLC. Keep this credit with the creative.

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
export function SketchAndroidRobotLogo({ size = 64, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  const id = useId();
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 64 64" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Android™ robot" data-drawing="sketch-androidlogo" overflow="visible" {...props}>
      <metadata>{"Android™ robot by Google (CC-BY-3.0).\n\nhttps://developer.android.com/distribute/marketing-tools/brand-guidelines\n\nThe Android robot is reproduced or modified from work created and shared by Google and used according to terms described in the Creative Commons 3.0 Attribution License. Android is a trademark of Google LLC. Keep this credit with the creative.\n\nAdapted and animated in the sketch style. Unofficial. No endorsement or trademark rights implied.\n\nhttps://creativecommons.org/licenses/by/3.0/\n\nSick UI animation and React wrapper only\n\nMIT License\n\nCopyright (c) 2026 Sick UI contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE."}</metadata>
    <style>{`@media (prefers-reduced-motion:no-preference){
    svg[data-drawing="sketch-androidlogo"]:is(:root,:hover,:active,:is(a,button,summary,label,[role=button],[role=tab],[role^=menuitem],[role=option]):is(:hover,:focus-visible) *) [data-part]{animation:var(--play);transform-origin:var(--pivot)}
    @keyframes sick-sketch-androidlogo-0{0%{animation-timing-function:steps(1,end);transform:translate(0,0) rotate(0deg)}8.3%,50%,91.7%{animation-timing-function:steps(1,end);transform:translate(.3px,-.2px) rotate(.3deg)}16.7%,58.3%{animation-timing-function:steps(1,end);transform:translate(-.35px,.2px) rotate(-.3deg)}25%,66.7%{animation-timing-function:steps(1,end);transform:translate(.1px,.35px) rotate(.2deg)}33.3%,75%{animation-timing-function:steps(1,end);transform:translate(-.2px,-.35px) rotate(-.3deg)}41.7%,83.3%{animation-timing-function:steps(1,end);transform:translate(.35px,.1px) rotate(.25deg)}100%{transform:translate(0,0) rotate(0deg)}}
    [data-drawing="sketch-androidlogo"] [data-part="0"]{--play:sick-sketch-androidlogo-0 1545ms cubic-bezier(.34,.02,.24,1);--pivot:32px 34px}
    @keyframes sick-sketch-androidlogo-1{0%{animation-timing-function:cubic-bezier(.36,.02,.55,2.41);transform:rotate(0deg) scale(1)}7.33%{animation-timing-function:cubic-bezier(.35,.46,.63,1);transform:rotate(0deg) scale(1.052,.935)}10.67%{animation-timing-function:cubic-bezier(.42,.46,0,1.15);transform:rotate(-.19deg) scale(1)}26%{animation-timing-function:cubic-bezier(.72,-.01,.45,-.07);transform:rotate(-7.35deg) scale(1)}34%{transform:rotate(-7.12deg) scale(1.045,.944)}36%{animation-timing-function:cubic-bezier(.41,.27,.46,.88);transform:rotate(-5.5deg) scale(1.049,.939)}42%{animation-timing-function:cubic-bezier(0,2.87,1,1.23);transform:rotate(6.8deg) scale(1)}60.67%{animation-timing-function:cubic-bezier(.36,.13,.32,2.06);transform:rotate(7.16deg) scale(1)}72%{animation-timing-function:cubic-bezier(.4,-.88,.07,2.58);transform:rotate(1.72deg) scale(1)}94.67%{transform:rotate(.07deg) scale(1)}100%{transform:rotate(0deg) scale(1)}}
    [data-drawing="sketch-androidlogo"] [data-part="1"]{--play:sick-sketch-androidlogo-1 1545ms linear;--pivot:32px 50px}
    @keyframes sick-sketch-androidlogo-2{0%{animation-timing-function:cubic-bezier(.36,.02,.55,2.41);transform:translate(0,0) rotate(0deg) scale(1)}7.33%{animation-timing-function:cubic-bezier(.35,.46,.63,.99);transform:translate(0,0) rotate(0deg) scale(1.052,.935)}10.67%{animation-timing-function:cubic-bezier(.45,.4,0,1.14);transform:translate(-.12px,0) rotate(-.19deg) scale(1)}24.67%{animation-timing-function:cubic-bezier(.78,.02,.49,-.18);transform:translate(-4.6px,0) rotate(-7.35deg) scale(1)}34%{transform:translate(-4.46px,0) rotate(-7.12deg) scale(1.045,.944)}35.33%{animation-timing-function:cubic-bezier(.51,.24,.49,.76);transform:translate(-3.93px,0) rotate(-6.28deg) scale(1.05,.937)}41.33%{animation-timing-function:cubic-bezier(.06,1.29,.07,1.58);transform:translate(3.93px,0) rotate(6.28deg) scale(1)}60.67%{animation-timing-function:cubic-bezier(.47,.17,.33,1.05);transform:translate(4.48px,0) rotate(7.16deg) scale(1)}69.33%{animation-timing-function:cubic-bezier(.36,2.9,.62,2.45);transform:translate(0,0) rotate(0deg) scale(1)}78%{animation-timing-function:cubic-bezier(.3,3,.34,.62);transform:translate(0,0) rotate(.96deg) scale(1)}100%{transform:translate(0,0) rotate(0deg) scale(1)}}
    [data-drawing="sketch-androidlogo"] [data-part="2"]{--play:sick-sketch-androidlogo-2 1545ms linear;--pivot:32px 50px}
    }`}</style>
    <g transform="translate(32 30.75) translate(-32 -32)"><filter id={"" + id + ""} colorInterpolationFilters="sRGB" x="-21%" y="-36%" width="142%" height="182%"><feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="3" seed="17" result="tooth"/><feDisplacementMap in="SourceGraphic" in2="tooth" scale=".94" xChannelSelector="R" yChannelSelector="G" result="ink"/><feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="3" seed="7"/><feColorMatrix values=".3 .6 .1 0 0  .3 .6 .1 0 0  .3 .6 .1 0 0  0 0 0 0 1" result="paper"/><feComposite in="ink" in2="paper" operator="arithmetic" k2=".97" k3=".215" k4="-.083"/><feComposite in2="ink" operator="in"/></filter><g filter={"url(#" + id + ")"}><g transform="translate(32 33) scale(.94) translate(-32 -32)"><g data-part="0"><g data-part="1"><path d="m47.29 16.85c-1.6 2.77-3.21 5.54-4.81 8.31-.09-.04-.18-.07-.27-.1-4.33-1.65-8.27-1.9-10.49-1.87-4.41.04-7.97 1.1-10.12 1.95-.2-.36-4.16-7.18-4.8-8.28a2.72 2.72 0 0 0-.33-.46c-.79-.86-2.16-1.15-3.28-.48-1.13.67-1.69 2.22-.92 3.57 4.62 8-.23-.52 4.62 7.98.04.07-1.17.62-3.31 2.41-3.2 2.69-9.01 8.85-10.08 18.87h57c-.28-2.64-.88-4.98-1.77-7.29-1.77-4.54-4.38-7.82-6.51-9.93a28.75 28.75 0 0 0-5.06-4.01c1.57-2.66 3.12-5.36 4.67-8.04.49-.86.44-1.89-.02-2.66a2.61 2.61 0 0 0-2.03-1.26c-1.24-.13-2.23.74-2.49 1.29z" fill="#3ddc84"/></g><g data-part="2"><g transform="translate(0)"><path d="m47.2 36.95c.94 1.4.77 3.16-.37 3.92-1.14.76-2.82.23-3.76-1.18-.93-1.4-.77-3.16.37-3.92 1.13-.74 2.81-.25 3.76 1.18z" fill="#202124"/><path d="m20.62 35.78c1.14.76 1.3 2.51.37 3.92-.94 1.4-2.62 1.93-3.76 1.17-1.14-.76-1.31-2.51-.38-3.92.96-1.43 2.64-1.92 3.77-1.17z" fill="#202124"/></g></g></g></g></g></g>
    </svg>
  );
}
