"use client";

import type { SVGProps } from "react";

/*!
HTML5 by W3C (CC-BY-3.0).

https://www.w3.org/html/logo/faq.html

HTML5 Logo by W3C. Original artwork at https://www.w3.org/html/logo/

Adapted and animated in the pixel style. Unofficial. No endorsement or trademark rights implied.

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
export function PixelHTML5Logo({ size = 64, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" role="img" aria-label="HTML5" data-pixel="htmllogo" overflow="visible" {...props}>
      <metadata>{"HTML5 by W3C (CC-BY-3.0).\n\nhttps://www.w3.org/html/logo/faq.html\n\nHTML5 Logo by W3C. Original artwork at https://www.w3.org/html/logo/\n\nAdapted and animated in the pixel style. Unofficial. No endorsement or trademark rights implied.\n\nhttps://creativecommons.org/licenses/by/3.0/\n\nSick UI animation and React wrapper only\n\nMIT License\n\nCopyright (c) 2026 Sick UI contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE."}</metadata>
    <style>{`@media (prefers-reduced-motion:no-preference){
    @keyframes sick-pixel-show{from{opacity:1}to{opacity:0}}
    @keyframes sick-pixel-hide{from{opacity:0}to{opacity:1}}
    [data-pixel="htmllogo"] g{--play:sick-pixel-hide 1120ms step-end}
    [data-pixel="htmllogo"] g:nth-of-type(2){--play:sick-pixel-show 80ms step-end}
    [data-pixel="htmllogo"] g:nth-of-type(3){--play:sick-pixel-show 80ms step-end 80ms}
    [data-pixel="htmllogo"] g:nth-of-type(4){--play:sick-pixel-show 160ms step-end 160ms}
    [data-pixel="htmllogo"] g:nth-of-type(5){--play:sick-pixel-show 80ms step-end 320ms}
    [data-pixel="htmllogo"] g:nth-of-type(6){--play:sick-pixel-show 160ms step-end 400ms}
    [data-pixel="htmllogo"] g:nth-of-type(7){--play:sick-pixel-show 160ms step-end 560ms}
    [data-pixel="htmllogo"] g:nth-of-type(8){--play:sick-pixel-show 80ms step-end 720ms}
    [data-pixel="htmllogo"] g:nth-of-type(9){--play:sick-pixel-show 80ms step-end 800ms}
    [data-pixel="htmllogo"] g:nth-of-type(10){--play:sick-pixel-show 240ms step-end 880ms}
    svg[data-pixel="htmllogo"]:is(:root,:hover,:active,:is(a,button,summary,label,[role=button],[role=tab],[role^=menuitem],[role=option]):is(:hover,:focus-visible) *) g{animation:var(--play)}
    }`}</style>
    <path fill="#a34a30" d="M6-1h4v1h-4z"/>
    <path fill="#ffd097" d="M6 0h4v1h-4zm0 1h2v1h-2zm0 1h1v1h-1z"/>
    <path fill="#f6a35c" d="M8 1h2v2h-2zm-1 3h3v1h-3zm0 1h2v1h-2zm-1 2h3v4h-3z"/>
    <path fill="#df7a3f" d="M8 13h1v2h-1zm-1 1h1v1h-1z"/>
    <path fill="#b9532f" d="M7 15h2v1h-2z"/>
    <path fill="#4f1a34" d="M7 16h2v1h-2z"/>
    <g><path fill="#a34a30" d="M1-1h5v1h-5zm9 0h5v1h-5zm-10 1h1v5h-1zm1 6h1v6h-1zm1 7h1v1h-1z"/>
    <path fill="#ffd097" d="M1 0h5v1h-5zm9 0h4v1h-4zm-9 1h1v4h-1zm2 0h3v2h-3zm-1 1h1v10h-1zm1 1h1v3h-1zm0 9h1v1h-1z"/>
    <path fill="#df7a3f" d="M14 0h1v5h-1zm-1 5h1v1h-1zm-1 2h1v5h-1zm-1 4h1v3h-1zm-2 1h2v2h-2zm-6 1h1v1h-1zm4 0h1v1h-1zm-3 1h3v1h-3zm5 0h1v1h-1z"/>
    <path fill="#4f1a34" d="M15 0h1v5h-1zm-14 5h1v1h-1zm13 0h1v7h-1zm-12 7h1v1h-1zm11 0h1v2h-1zm-10 2h1v1h-1zm9 0h1v1h-1zm-8 1h2v1h-2zm6 0h2v1h-2zm-4 1h1v1h-1zm3 0h1v1h-1z"/>
    <path fill="#fff5dd" d="M2 1h1v1h-1z"/>
    <path fill="#f6a35c" d="M10 1h4v2h-4zm-3 1h1v1h-1zm5 1h2v2h-2zm-6 1h1v2h-1zm4 0h2v2h-2zm-1 1h1v1h-1zm3 0h1v2h-1zm-9 1h1v6h-1zm1 1h2v2h-2zm5 0h1v4h-1zm-5 4h1v3h-1zm1 1h2v2h-2z"/>
    <path fill="#ffffff" d="M4 3h8v1h-8zm0 1h2v3h-2zm2 2h6v1h-6zm4 1h2v4h-2zm-6 2h2v2h-2zm1 2h6v1h-6zm2 1h2v1h-2z"/>
    <path fill="#b9532f" d="M13 6h1v6h-1zm-1 6h1v2h-1zm-2 2h2v1h-2zm-4 1h1v1h-1zm3 0h1v1h-1z"/></g>
    <g opacity="0"><path fill="#a34a30" d="M3-1h3v1h-3zm7 0h3v1h-3zm-8 1h1v5h-1zm1 6h1v8h-1z"/>
    <path fill="#ffd097" d="M3 0h3v3h-3zm7 0h2v1h-2zm-7 3h1v2h-1zm1 9h1v1h-1z"/>
    <path fill="#df7a3f" d="M12 0h1v5h-1zm-1 5h1v1h-1zm-2 5h1v1h-1zm0 2h2v2h-2zm-5 1h1v1h-1zm3 0h1v1h-1zm-2 1h2v1h-2z"/>
    <path fill="#4f1a34" d="M13 0h1v5h-1zm-10 5h1v1h-1zm9 0h1v7h-1zm-1 7h1v3h-1zm-7 2h1v1h-1zm1 1h2v1h-2zm4 0h2v1h-2z"/>
    <path fill="#f6a35c" d="M10 1h2v2h-2zm-3 1h1v1h-1zm-1 2h1v2h-1zm4 0h2v1h-2zm-1 1h2v1h-2zm-5 2h2v2h-2zm5 0h1v3h-1zm-5 4h1v1h-1zm1 1h2v2h-2z"/>
    <path fill="#ffffff" d="M4 3h8v1h-8zm0 1h2v3h-2zm2 2h6v1h-6zm4 1h2v4h-2zm-6 2h2v2h-2zm1 2h6v1h-6zm2 1h2v1h-2z"/>
    <path fill="#b9532f" d="M11 11h1v1h-1zm-2 3h2v1h-2z"/></g>
    <g opacity="0"><path fill="#a34a30" d="M5 0h1v14h-1zm1 15h1v1h-1z"/>
    <path fill="#4f1a34" d="M10 0h1v12h-1zm-1 12h1v4h-1zm-3 2h1v1h-1z"/>
    <path fill="#ffd097" d="M7 2h1v1h-1zm-1 1h1v3h-1zm0 9h1v1h-1z"/>
    <path fill="#f6a35c" d="M7 3h3v1h-3zm-1 3h3v1h-3zm0 5h2v1h-2zm1 1h1v2h-1z"/>
    <path fill="#df7a3f" d="M9 5h1v1h-1zm-1 6h1v2h-1zm-2 2h1v1h-1z"/>
    <path fill="#b9532f" d="M9 6h1v6h-1z"/></g>
    <g opacity="0"><path fill="#a34a30" d="M3-1h3v1h-3zm7 0h3v1h-3zm-8 1h1v5h-1zm1 6h1v8h-1z"/>
    <path fill="#ffd097" d="M3 0h3v5h-3zm7 0h2v1h-2zm-4 3h1v1h-1zm-2 2h1v1h-1zm0 7h1v1h-1z"/>
    <path fill="#df7a3f" d="M12 0h1v5h-1zm-1 5h1v1h-1zm-1 3h1v6h-1zm-1 2h1v4h-1zm-1 2h1v1h-1zm-4 1h1v1h-1zm3 0h1v1h-1zm-2 1h2v1h-2z"/>
    <path fill="#4f1a34" d="M13 0h1v5h-1zm-10 5h1v1h-1zm9 0h1v7h-1zm-1 7h1v3h-1zm-7 2h1v1h-1zm1 1h2v1h-2zm4 0h2v1h-2z"/>
    <path fill="#f6a35c" d="M10 1h2v4h-2zm-3 1h1v2h-1zm1 1h2v1h-2zm-2 1h1v3h-1zm-1 1h1v9h-1zm4 0h2v3h-2zm-5 1h1v6h-1zm3 0h2v1h-2zm2 2h1v2h-1zm-3 3h3v1h-3zm0 1h2v1h-2zm0 1h1v1h-1z"/>
    <path fill="#b9532f" d="M11 6h1v6h-1zm-2 8h2v1h-2z"/></g>
    <g opacity="0"><path fill="#a34a30" d="M1-1h5v1h-5zm9 0h5v1h-5zm-10 1h1v5h-1zm1 6h1v6h-1zm1 7h1v1h-1z"/>
    <path fill="#ffd097" d="M1 0h5v1h-5zm9 0h4v1h-4zm-9 1h1v4h-1zm2 0h3v3h-3zm-1 1h1v10h-1zm1 2h2v1h-2zm0 1h1v1h-1zm0 7h1v1h-1z"/>
    <path fill="#df7a3f" d="M14 0h1v5h-1zm-1 5h1v1h-1zm-1 2h1v5h-1zm-1 1h1v6h-1zm-1 2h1v4h-1zm-1 1h1v4h-1zm-1 1h1v1h-1zm-5 1h1v1h-1zm4 0h1v1h-1zm-3 1h3v1h-3z"/>
    <path fill="#4f1a34" d="M15 0h1v5h-1zm-14 5h1v1h-1zm13 0h1v7h-1zm-12 7h1v1h-1zm11 0h1v2h-1zm-10 2h1v1h-1zm9 0h1v1h-1zm-8 1h2v1h-2zm6 0h2v1h-2zm-4 1h1v1h-1zm3 0h1v1h-1z"/>
    <path fill="#fff5dd" d="M2 1h1v1h-1z"/>
    <path fill="#f6a35c" d="M10 1h4v4h-4zm-3 1h1v2h-1zm-1 1h1v4h-1zm2 0h2v1h-2zm-3 1h1v10h-1zm-1 1h1v9h-1zm5 0h4v2h-4zm-6 1h1v6h-1zm4 0h2v1h-2zm2 1h3v1h-3zm0 1h2v2h-2zm0 2h1v1h-1zm-3 1h3v1h-3zm0 1h2v1h-2zm0 1h1v1h-1z"/>
    <path fill="#b9532f" d="M13 6h1v6h-1zm-1 6h1v2h-1zm-2 2h2v1h-2zm-4 1h1v1h-1zm3 0h1v1h-1z"/></g>
    <g opacity="0"><path fill="#a34a30" d="M1-1h5v1h-5zm9 0h5v1h-5zm-10 1h1v5h-1zm1 6h1v6h-1zm1 7h1v1h-1z"/>
    <path fill="#ffd097" d="M1 0h5v1h-5zm9 0h4v1h-4zm-9 1h1v4h-1zm2 0h3v2h-3zm-1 1h1v10h-1zm1 1h1v3h-1zm0 9h1v1h-1z"/>
    <path fill="#df7a3f" d="M14 0h1v5h-1zm-1 5h1v1h-1zm-1 2h1v5h-1zm-1 1h1v6h-1zm-1 2h1v4h-1zm-1 1h1v4h-1zm-1 1h1v1h-1zm-5 1h1v1h-1zm4 0h1v1h-1zm-3 1h3v1h-3z"/>
    <path fill="#4f1a34" d="M15 0h1v5h-1zm-14 5h1v1h-1zm13 0h1v7h-1zm-12 7h1v1h-1zm11 0h1v2h-1zm-10 2h1v1h-1zm9 0h1v1h-1zm-8 1h2v1h-2zm6 0h2v1h-2zm-4 1h1v1h-1zm3 0h1v1h-1z"/>
    <path fill="#fff5dd" d="M2 1h1v1h-1z"/>
    <path fill="#f6a35c" d="M10 1h4v2h-4zm-3 1h1v1h-1zm5 1h2v2h-2zm-6 1h1v3h-1zm4 0h2v4h-2zm-1 1h1v6h-1zm3 0h1v2h-1zm-9 1h3v6h-3zm4 0h2v1h-2zm3 2h1v2h-1zm-4 3h3v1h-3zm-2 1h4v1h-4zm0 1h3v1h-3z"/>
    <path fill="#ffffff" d="M4 3h8v1h-8zm0 1h2v2h-2z"/>
    <path fill="#b9532f" d="M13 6h1v6h-1zm-1 6h1v2h-1zm-2 2h2v1h-2zm-4 1h1v1h-1zm3 0h1v1h-1z"/></g>
    <g opacity="0"><path fill="#a34a30" d="M1-1h5v1h-5zm9 0h5v1h-5zm-10 1h1v5h-1zm1 6h1v6h-1zm1 7h1v1h-1z"/>
    <path fill="#ffd097" d="M1 0h5v1h-5zm9 0h4v1h-4zm-9 1h1v4h-1zm2 0h3v2h-3zm-1 1h1v10h-1zm1 1h1v3h-1zm0 9h1v1h-1z"/>
    <path fill="#df7a3f" d="M14 0h1v5h-1zm-1 5h1v1h-1zm-1 2h1v5h-1zm-1 2h1v5h-1zm-1 1h1v4h-1zm-1 1h1v4h-1zm-1 1h1v1h-1zm-5 1h1v1h-1zm4 0h1v1h-1zm-3 1h3v1h-3z"/>
    <path fill="#4f1a34" d="M15 0h1v5h-1zm-14 5h1v1h-1zm13 0h1v7h-1zm-12 7h1v1h-1zm11 0h1v2h-1zm-10 2h1v1h-1zm9 0h1v1h-1zm-8 1h2v1h-2zm6 0h2v1h-2zm-4 1h1v1h-1zm3 0h1v1h-1z"/>
    <path fill="#fff5dd" d="M2 1h1v1h-1z"/>
    <path fill="#f6a35c" d="M10 1h4v2h-4zm-3 1h1v1h-1zm5 1h2v2h-2zm-6 1h1v2h-1zm4 0h2v2h-2zm-1 1h1v1h-1zm3 0h1v2h-1zm-9 1h1v6h-1zm1 1h2v7h-2zm5 0h1v4h-1zm1 2h1v1h-1zm-4 2h3v1h-3zm0 1h2v1h-2zm0 1h1v1h-1z"/>
    <path fill="#ffffff" d="M4 3h8v1h-8zm0 1h2v3h-2zm2 2h6v1h-6zm4 1h2v2h-2z"/>
    <path fill="#b9532f" d="M13 6h1v6h-1zm-1 6h1v2h-1zm-2 2h2v1h-2zm-4 1h1v1h-1zm3 0h1v1h-1z"/></g>
    <g opacity="0"><path fill="#a34a30" d="M1-1h5v1h-5zm9 0h5v1h-5zm-10 1h1v5h-1zm1 6h1v6h-1zm1 7h1v1h-1z"/>
    <path fill="#ffd097" d="M1 0h5v1h-5zm9 0h4v1h-4zm-9 1h1v4h-1zm2 0h3v2h-3zm-1 1h1v10h-1zm1 1h1v3h-1zm0 9h1v1h-1z"/>
    <path fill="#df7a3f" d="M14 0h1v5h-1zm-1 5h1v1h-1zm-1 2h1v5h-1zm-1 4h1v3h-1zm-2 1h2v2h-2zm-6 1h1v1h-1zm4 0h1v1h-1zm-3 1h3v1h-3zm5 0h1v1h-1z"/>
    <path fill="#4f1a34" d="M15 0h1v5h-1zm-14 5h1v1h-1zm13 0h1v7h-1zm-12 7h1v1h-1zm11 0h1v2h-1zm-10 2h1v1h-1zm9 0h1v1h-1zm-8 1h2v1h-2zm6 0h2v1h-2zm-4 1h1v1h-1zm3 0h1v1h-1z"/>
    <path fill="#fff5dd" d="M2 1h1v1h-1z"/>
    <path fill="#f6a35c" d="M10 1h4v2h-4zm-3 1h1v1h-1zm5 1h2v2h-2zm-6 1h1v2h-1zm4 0h2v2h-2zm-1 1h1v1h-1zm3 0h1v2h-1zm-9 1h1v6h-1zm1 1h2v2h-2zm5 0h1v4h-1zm-5 4h1v3h-1zm1 1h2v2h-2z"/>
    <path fill="#ffffff" d="M4 3h8v1h-8zm0 1h2v3h-2zm2 2h6v1h-6zm4 1h2v4h-2zm-6 2h2v2h-2zm1 2h6v1h-6zm2 1h2v1h-2z"/>
    <path fill="#b9532f" d="M13 6h1v6h-1zm-1 6h1v2h-1zm-2 2h2v1h-2zm-4 1h1v1h-1zm3 0h1v1h-1z"/></g>
    <g opacity="0"><path fill="#a34a30" d="M1-1h5v1h-5zm9 0h5v1h-5zm-10 1h1v5h-1zm1 6h1v6h-1zm1 7h1v1h-1z"/>
    <path fill="#ffd097" d="M1 0h5v1h-5zm9 0h4v1h-4zm-9 1h1v4h-1zm2 0h3v2h-3zm-1 1h1v10h-1zm1 1h1v3h-1zm0 9h1v1h-1z"/>
    <path fill="#df7a3f" d="M14 0h1v5h-1zm-1 5h1v1h-1zm-1 2h1v5h-1zm-1 4h1v3h-1zm-2 1h2v2h-2zm-6 1h1v1h-1zm4 0h1v1h-1zm-3 1h3v1h-3zm5 0h1v1h-1z"/>
    <path fill="#4f1a34" d="M15 0h1v5h-1zm-14 5h1v1h-1zm13 0h1v7h-1zm-12 7h1v1h-1zm11 0h1v2h-1zm-10 2h1v1h-1zm9 0h1v1h-1zm-8 1h2v1h-2zm6 0h2v1h-2zm-4 1h1v1h-1zm3 0h1v1h-1z"/>
    <path fill="#fff5dd" d="M2 1h1v1h-1z"/>
    <path fill="#f6a35c" d="M10 1h4v2h-4zm-3 1h1v1h-1zm5 1h2v2h-2zm-6 1h1v2h-1zm4 0h2v2h-2zm-1 1h1v1h-1zm3 0h1v2h-1zm-9 1h1v6h-1zm1 1h2v2h-2zm5 0h1v4h-1zm-5 4h1v3h-1zm1 1h2v2h-2z"/>
    <path fill="#ffffff" d="M4 3h8v1h-8zm0 1h2v3h-2zm2 2h6v1h-6zm4 1h2v4h-2zm-6 2h2v2h-2zm1 2h6v1h-6zm2 1h2v1h-2z"/>
    <path fill="#b9532f" d="M13 6h1v6h-1zm-1 6h1v2h-1zm-2 2h2v1h-2zm-4 1h1v1h-1zm3 0h1v1h-1z"/></g>
    <g opacity="0"><path fill="#a34a30" d="M1-1h5v1h-5zm9 0h5v1h-5zm-10 1h1v5h-1zm1 6h1v6h-1zm1 7h1v1h-1z"/>
    <path fill="#ffd097" d="M1 0h5v1h-5zm9 0h4v1h-4zm-9 1h1v4h-1zm2 0h3v2h-3zm-1 1h1v10h-1zm1 1h1v3h-1zm0 9h1v1h-1z"/>
    <path fill="#df7a3f" d="M14 0h1v5h-1zm-1 5h1v1h-1zm-1 2h1v5h-1zm-1 4h1v3h-1zm-2 1h2v2h-2zm-6 1h1v1h-1zm4 0h1v1h-1zm-3 1h3v1h-3zm5 0h1v1h-1z"/>
    <path fill="#4f1a34" d="M15 0h1v5h-1zm-14 5h1v1h-1zm13 0h1v7h-1zm-12 7h1v1h-1zm11 0h1v2h-1zm-10 2h1v1h-1zm9 0h1v1h-1zm-8 1h2v1h-2zm6 0h2v1h-2zm-4 1h1v1h-1zm3 0h1v1h-1z"/>
    <path fill="#fff5dd" d="M2 1h1v1h-1z"/>
    <path fill="#f6a35c" d="M10 1h4v2h-4zm-3 1h1v1h-1zm5 1h2v2h-2zm-6 1h1v2h-1zm4 0h2v2h-2zm-1 1h1v1h-1zm3 0h1v2h-1zm-9 1h1v6h-1zm1 1h2v2h-2zm5 0h1v4h-1zm-5 4h1v3h-1zm1 1h2v2h-2z"/>
    <path fill="#ffffff" d="M4 3h8v1h-8zm0 1h2v3h-2zm2 2h6v1h-6zm4 1h2v4h-2zm-6 2h2v2h-2zm1 2h6v1h-6zm2 1h2v1h-2z"/>
    <path fill="#b9532f" d="M13 6h1v6h-1zm-1 6h1v2h-1zm-2 2h2v1h-2zm-4 1h1v1h-1zm3 0h1v1h-1z"/></g>
    </svg>
  );
}
