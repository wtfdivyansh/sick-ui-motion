"use client";

import { useId, type SVGProps } from "react";

/*!
JavaScript by Christopher Williams (MIT).

https://github.com/voodootikigod/logo.js

The JS community logo. Use for identification without implying endorsement.

Adapted and animated in the sketch style. Unofficial. No endorsement or trademark rights implied.

The MIT License (MIT)

Copyright (c) 2011 Christopher Williams <chris@iterativedesigns.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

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
export function SketchJavaScriptLogo({ size = 64, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  const id = useId();
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 64 64" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="JavaScript" data-drawing="sketch-javascriptlogo" overflow="visible" {...props}>
      <metadata>{"JavaScript by Christopher Williams (MIT).\n\nhttps://github.com/voodootikigod/logo.js\n\nThe JS community logo. Use for identification without implying endorsement.\n\nAdapted and animated in the sketch style. Unofficial. No endorsement or trademark rights implied.\n\nThe MIT License (MIT)\n\nCopyright (c) 2011 Christopher Williams <chris@iterativedesigns.com>\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in\nall copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN\nTHE SOFTWARE.\n\nSick UI animation and React wrapper only\n\nMIT License\n\nCopyright (c) 2026 Sick UI contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE."}</metadata>
    <style>{`@media (prefers-reduced-motion:no-preference){
    svg[data-drawing="sketch-javascriptlogo"]:is(:root,:hover,:active,:is(a,button,summary,label,[role=button],[role=tab],[role^=menuitem],[role=option]):is(:hover,:focus-visible) *) [data-part]{animation:var(--play);transform-origin:var(--pivot)}
    @keyframes sick-sketch-javascriptlogo-0{0%{animation-timing-function:steps(1,end);transform:translate(0,0) rotate(0deg)}8.3%,50%,91.7%{animation-timing-function:steps(1,end);transform:translate(.1px,.35px) rotate(.2deg)}16.7%,58.3%{animation-timing-function:steps(1,end);transform:translate(-.2px,-.35px) rotate(-.3deg)}25%,66.7%{animation-timing-function:steps(1,end);transform:translate(.35px,.1px) rotate(.25deg)}33.3%,75%{animation-timing-function:steps(1,end);transform:translate(.3px,-.2px) rotate(.3deg)}41.7%,83.3%{animation-timing-function:steps(1,end);transform:translate(-.35px,.2px) rotate(-.3deg)}100%{transform:translate(0,0) rotate(0deg)}}
    [data-drawing="sketch-javascriptlogo"] [data-part="0"]{--play:sick-sketch-javascriptlogo-0 1442ms cubic-bezier(.34,.02,.24,1);--pivot:32px 34px}
    @keyframes sick-sketch-javascriptlogo-1{0%{animation-timing-function:cubic-bezier(.62,-.05,.38,1.05);transform:translate(0,0) rotate(0deg) scale(1)}7.86%{animation-timing-function:cubic-bezier(.26,1.01,.5,1.09);transform:translate(0,0) rotate(0deg) scale(1.12,.8)}27.86%{animation-timing-function:cubic-bezier(.35,.06,.68,.29);transform:translate(0,-14.65px) rotate(-15.63deg) scale(1.003,1.073)}38.57%{animation-timing-function:cubic-bezier(.28,1.15,.55,1.04);transform:translate(0,0) rotate(0deg) scale(1.14,.78)}50%{animation-timing-function:cubic-bezier(.36,.08,.68,.34);transform:translate(0,-3.85px) rotate(0deg) scale(1,1.045)}55.71%{animation-timing-function:cubic-bezier(.29,2.03,0,.75);transform:translate(0,0) rotate(0deg) scale(1,.92)}70.71%,100%{transform:translate(0,0) rotate(0deg) scale(1)}}
    [data-drawing="sketch-javascriptlogo"] [data-part="1"]{--play:sick-sketch-javascriptlogo-1 1442ms linear;--pivot:27px 55px}
    @keyframes sick-sketch-javascriptlogo-2{0%{animation-timing-function:cubic-bezier(.62,-.05,.38,1.05);transform:translate(0,0) rotate(0deg) scale(1)}16.43%{animation-timing-function:cubic-bezier(.32,.5,.66,.82);transform:translate(0,2px) rotate(0deg) scale(1.1,.84)}21.43%{animation-timing-function:cubic-bezier(.32,1.23,.63,.94);transform:translate(0,-9.95px) rotate(103.54deg) scale(1.02,.967)}30.71%{animation-timing-function:cubic-bezier(.36,.01,.68,.16);transform:translate(0,-12.98px) rotate(130.35deg) scale(1)}45.71%{animation-timing-function:cubic-bezier(.34,.31,.68,.65);transform:translate(0,-1.99px) rotate(310.9deg) scale(1.079,.874)}47.14%{animation-timing-function:cubic-bezier(.28,1.14,.55,1.04);transform:translate(0,1px) rotate(360deg) scale(1.1,.84)}58.57%{animation-timing-function:cubic-bezier(.36,.08,.68,.34);transform:translate(0,-2.89px) rotate(360deg) scale(1,1.046)}64.29%{animation-timing-function:cubic-bezier(.23,1.87,0,.81);transform:translate(0,0) rotate(360deg) scale(1,.94)}82.14%,100%{transform:translate(0,0) rotate(360deg) scale(1)}}
    [data-drawing="sketch-javascriptlogo"] [data-part="2"]{--play:sick-sketch-javascriptlogo-2 1442ms linear;--pivot:46px 41px}
    }`}</style>
    <g transform="translate(32 31) translate(-32 -32)"><filter id={"" + id + ""} colorInterpolationFilters="sRGB" x="-21%" y="-21%" width="142%" height="152%"><feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="3" seed="17" result="tooth"/><feDisplacementMap in="SourceGraphic" in2="tooth" scale=".94" xChannelSelector="R" yChannelSelector="G" result="ink"/><feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="3" seed="7"/><feColorMatrix values=".3 .6 .1 0 0  .3 .6 .1 0 0  .3 .6 .1 0 0  0 0 0 0 1" result="paper"/><feComposite in="ink" in2="paper" operator="arithmetic" k2=".97" k3=".215" k4="-.083"/><feComposite in2="ink" operator="in"/></filter><g filter={"url(#" + id + ")"}><g transform="translate(32 33) scale(.94) translate(-32 -32)"><g data-part="0"><rect x="4" y="4" width="56" height="56" rx="13" fill="#f7df1e"/><g data-part="1"><path d="m34.45 29.74h-5.24c0 4.52-.02 9.02-.02 13.54 0 2.88.14 5.52-.33 6.33-.77 1.61-2.75 1.4-3.65 1.12-.92-.46-1.39-1.09-1.94-2-.14-.24-.25-.45-.29-.45l-4.26 2.62c.71 1.47 1.75 2.74 3.09 3.54 1.99 1.19 4.67 1.58 7.48.95 1.83-.53 3.4-1.62 4.23-3.3 1.19-2.17.93-4.83.92-7.8.03-4.8 0-9.59 0-14.42l.01-.13z" fill="#000"/></g><g data-part="2"><path d="m55.41 46.64c-.41-2.55-2.07-4.7-7-6.7-1.72-.8-3.63-1.36-4.2-2.66-.21-.77-.24-1.19-.1-1.64.35-1.51 2.13-1.96 3.53-1.54.91.28 1.75.98 2.28 2.1 2.41-1.58 2.41-1.58 4.09-2.63-.63-.98-.94-1.4-1.36-1.82-1.47-1.64-3.43-2.48-6.62-2.41l-1.64.21c-1.58.38-3.08 1.22-3.99 2.34-2.66 3.01-1.89 8.26 1.33 10.43 3.18 2.38 7.84 2.91 8.43 5.15.56 2.73-2.03 3.6-4.58 3.29-1.9-.42-2.94-1.37-4.1-3.12l-4.27 2.45c.49 1.12 1.05 1.61 1.89 2.59 4.06 4.1 14.21 3.89 16.03-2.34.07-.21.56-1.65.18-3.85l.1.15z" fill="#000"/></g></g></g></g></g>
    </svg>
  );
}
