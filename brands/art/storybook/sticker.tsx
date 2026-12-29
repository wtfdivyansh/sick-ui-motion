"use client";

import { useId, type SVGProps } from "react";

/*!
Storybook by Storybooks (MIT).

https://github.com/storybookjs/brand

Based on the Storybook brand repository.

Adapted and animated in the sticker style. Unofficial. No endorsement or trademark rights implied.

MIT License

Copyright (c) 2017 Storybooks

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
export function StickerStorybookLogo({ size = 64, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  const id = useId();
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 64 64" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Storybook" data-drawing="sticker-storybooklogo" overflow="visible" {...props}>
      <metadata>{"Storybook by Storybooks (MIT).\n\nhttps://github.com/storybookjs/brand\n\nBased on the Storybook brand repository.\n\nAdapted and animated in the sticker style. Unofficial. No endorsement or trademark rights implied.\n\nMIT License\n\nCopyright (c) 2017 Storybooks\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n\nSick UI animation and React wrapper only\n\nMIT License\n\nCopyright (c) 2026 Sick UI contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE."}</metadata>
    <style>{`@media (prefers-reduced-motion:no-preference){
    svg[data-drawing="sticker-storybooklogo"]:is(:root,:hover,:active,:is(a,button,summary,label,[role=button],[role=tab],[role^=menuitem],[role=option]):is(:hover,:focus-visible) *) [data-part]{animation:var(--play);transform-origin:var(--pivot)}
    @keyframes sick-sticker-storybooklogo-0{0%,100%{transform:translate(0,0);opacity:0}2%{animation-timing-function:cubic-bezier(0,1.37,.43,.93);opacity:0}4%{animation-timing-function:cubic-bezier(.4,.07,0,1.74);transform:translate(0,0);opacity:1}52.67%{animation-timing-function:cubic-bezier(.35,.3,.33,1.02);transform:translate(.87px,0)}64.67%{animation-timing-function:cubic-bezier(0,1.37,.43,.93);transform:translate(0,0);opacity:1}66.67%{opacity:0}}
    [data-drawing="sticker-storybooklogo"] [data-part="0"]{--play:sick-sticker-storybooklogo-0 1440ms linear;--pivot:10px 32px}
    @keyframes sick-sticker-storybooklogo-1{0%{stroke-dashoffset:1.02;opacity:0}19.33%{animation-timing-function:cubic-bezier(0,1.37,.43,.93);opacity:0}21.33%{animation-timing-function:cubic-bezier(.86,.04,.8,-.27);stroke-dashoffset:1.02;opacity:1}32%{animation-timing-function:cubic-bezier(.51,.26,.49,.74);stroke-dashoffset:.937}38.67%{animation-timing-function:cubic-bezier(.11,1.33,0,.94);stroke-dashoffset:.083}58.67%{stroke-dashoffset:0}64.67%{animation-timing-function:cubic-bezier(0,1.37,.43,.93);opacity:1}66.67%{opacity:0}100%{stroke-dashoffset:0;opacity:0}}
    [data-drawing="sticker-storybooklogo"] [data-part="1"]{--play:sick-sticker-storybooklogo-1 1440ms linear;--pivot:16px 24px}
    @keyframes sick-sticker-storybooklogo-2{0%{animation-timing-function:cubic-bezier(.09,.11,.67,-.86);transform:skewY(0deg) scale(1)}21.33%{animation-timing-function:cubic-bezier(.76,.52,1,1.3);transform:skewY(-1.41deg) scale(.795,1)}29.33%{animation-timing-function:cubic-bezier(.4,-.27,.49,2.32);transform:skewY(-5deg) scale(.2,1)}50.67%{animation-timing-function:cubic-bezier(.36,.04,.68,.25);transform:skewY(-5.93deg) scale(.171,1)}64%{animation-timing-function:cubic-bezier(.22,1.84,0,.81);transform:skewY(0deg) scale(1.05,1)}82%,100%{transform:skewY(0deg) scale(1)}}
    [data-drawing="sticker-storybooklogo"] [data-part="2"]{--play:sick-sticker-storybooklogo-2 1440ms linear;--pivot:10px 32px}
    @keyframes sick-sticker-storybooklogo-3{0%,100%{transform:scale(1)}63.33%{animation-timing-function:cubic-bezier(.47,.08,.24,1.35);transform:scale(1,1.002)}70%{animation-timing-function:cubic-bezier(.46,.19,.33,1.05);transform:scale(1,1.284)}75.33%{animation-timing-function:cubic-bezier(.47,1.77,.35,1.1);transform:scale(1,.8)}82%{transform:scale(1,.996)}}
    [data-drawing="sticker-storybooklogo"] [data-part="3"]{--play:sick-sticker-storybooklogo-3 1440ms linear;--pivot:45.5px 5px}
    }`}</style>
    <defs><filter id={"" + id + "-shadow"} x="-25%" y="-20%" width="150%" height="150%" colorInterpolationFilters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="3.8"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 16 -9.6" result="closed"/><feComposite in="SourceGraphic" in2="closed" operator="over"/><feDropShadow dx="0" dy=".9" stdDeviation=".9" floodColor="#2c2416" floodOpacity=".26"/></filter></defs>
    <g transform="translate(32 32) scale(.915) translate(-32 -32)"><g filter={"url(#" + id + "-shadow)"}><g opacity="0" data-part="0"><path d="m11.4 7.4 40.2-1.8v52.8l-39-1.8z" fill="#fff" stroke="#fff" strokeWidth="5"/></g><g data-part="2"><g transform="translate(0)"><path d="m11.32 55.61L9.59 9.46c-.05-1.52 1.11-2.81 2.64-2.91L51.48 4.1c1.55-.1 2.88 1.08 2.98 2.63 0 .06 0 .11 0 .17v50.29c0 1.55-1.25 2.81-2.81 2.81-.04 0-.08 0-.12 0l-37.52-1.69c-1.46-.06-2.63-1.24-2.69-2.7h0z" fill="#fff" stroke="#fff" strokeWidth="5"/><g data-part="3"><path d="m42.73 10.96.26-6.45 5.4-.42.23 6.65c.01.23-.18.43-.41.44-.1 0-.19-.03-.27-.09l-2.08-1.64-2.46 1.86c-.19.14-.45.11-.59-.08-.06-.07-.09-.17-.08-.27z" fill="#fff" stroke="#fff" strokeWidth="5"/></g><path d="m35.83 25.16c0 1.1 7.37.57 8.36-.19 0-7.45-4-11.37-11.32-11.37-7.31 0-11.41 3.98-11.41 9.94 0 10.38 14.01 10.58 14.01 16.25 0 1.59-.78 2.53-2.49 2.53-2.23 0-3.12-1.14-3.01-5.02 0-.84-8.51-1.1-8.77 0-.66 9.39 5.19 12.1 11.88 12.1 6.49 0 11.58-3.45 11.58-9.71 0-11.13-14.22-10.83-14.22-16.35 0-2.23 1.66-2.53 2.64-2.53 1.04 0 2.91.18 2.75 4.35z" fill="#fff" stroke="#fff" strokeWidth="5"/></g></g></g><g opacity="0" data-part="0"><path d="m11.4 7.4 40.2-1.8v52.8l-39-1.8z" fill="#f3e9ee"/></g><g opacity="0" data-part="1"><g transform="translate(0)"><path d="M24 21H44" fill="none" stroke="#e0b3c6" strokeWidth="3" pathLength=".3846" strokeDasharray="1.02 3"/><path d="M24 30H44" fill="none" stroke="#e0b3c6" strokeWidth="3" pathLength=".3846" strokeDasharray=".6354 3"/><path d="M24 39H36" fill="none" stroke="#e0b3c6" strokeWidth="3" pathLength=".2308" strokeDasharray=".2508 3"/></g></g><g data-part="2"><g transform="translate(0)"><path d="m11.32 55.61L9.59 9.46c-.05-1.52 1.11-2.81 2.64-2.91L51.48 4.1c1.55-.1 2.88 1.08 2.98 2.63 0 .06 0 .11 0 .17v50.29c0 1.55-1.25 2.81-2.81 2.81-.04 0-.08 0-.12 0l-37.52-1.69c-1.46-.06-2.63-1.24-2.69-2.7h0z" fill="#ff4785"/><g data-part="3"><path d="m42.73 10.96.26-6.45 5.4-.42.23 6.65c.01.23-.18.43-.41.44-.1 0-.19-.03-.27-.09l-2.08-1.64-2.46 1.86c-.19.14-.45.11-.59-.08-.06-.07-.09-.17-.08-.27z" fill="#fff"/></g><path d="m35.83 25.16c0 1.1 7.37.57 8.36-.19 0-7.45-4-11.37-11.32-11.37-7.31 0-11.41 3.98-11.41 9.94 0 10.38 14.01 10.58 14.01 16.25 0 1.59-.78 2.53-2.49 2.53-2.23 0-3.12-1.14-3.01-5.02 0-.84-8.51-1.1-8.77 0-.66 9.39 5.19 12.1 11.88 12.1 6.49 0 11.58-3.45 11.58-9.71 0-11.13-14.22-10.83-14.22-16.35 0-2.23 1.66-2.53 2.64-2.53 1.04 0 2.91.18 2.75 4.35z" fill="#fff"/></g></g></g>
    </svg>
  );
}
