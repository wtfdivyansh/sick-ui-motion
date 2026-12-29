"use client";

import type { SVGProps } from "react";

/*!
Git by Jason Long (CC-BY-3.0).

https://git-scm.com/community/logos

Git and the Git logo are trademarks of Software Freedom Conservancy, Inc. Use only to identify Git. See https://git-scm.com/about/trademark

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
export function PixelGitLogo({ size = 64, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" role="img" aria-label="Git" data-pixel="gitlogo" overflow="visible" {...props}>
      <metadata>{"Git by Jason Long (CC-BY-3.0).\n\nhttps://git-scm.com/community/logos\n\nGit and the Git logo are trademarks of Software Freedom Conservancy, Inc. Use only to identify Git. See https://git-scm.com/about/trademark\n\nAdapted and animated in the pixel style. Unofficial. No endorsement or trademark rights implied.\n\nhttps://creativecommons.org/licenses/by/3.0/\n\nSick UI animation and React wrapper only\n\nMIT License\n\nCopyright (c) 2026 Sick UI contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE."}</metadata>
    <style>{`@media (prefers-reduced-motion:no-preference){
    @keyframes sick-pixel-show{from{opacity:1}to{opacity:0}}
    @keyframes sick-pixel-hide{from{opacity:0}to{opacity:1}}
    [data-pixel="gitlogo"] g{--play:sick-pixel-hide 1200ms step-end}
    [data-pixel="gitlogo"] g:nth-of-type(2){--play:sick-pixel-show 80ms step-end}
    [data-pixel="gitlogo"] g:nth-of-type(3){--play:sick-pixel-show 160ms step-end 80ms}
    [data-pixel="gitlogo"] g:nth-of-type(4){--play:sick-pixel-show 80ms step-end 240ms}
    [data-pixel="gitlogo"] g:nth-of-type(5){--play:sick-pixel-show 80ms step-end 320ms}
    [data-pixel="gitlogo"] g:nth-of-type(6){--play:sick-pixel-show 160ms step-end 400ms}
    [data-pixel="gitlogo"] g:nth-of-type(7){--play:sick-pixel-show 80ms step-end 560ms}
    [data-pixel="gitlogo"] g:nth-of-type(8){--play:sick-pixel-show 160ms step-end 640ms}
    [data-pixel="gitlogo"] g:nth-of-type(9){--play:sick-pixel-show 80ms step-end 800ms}
    [data-pixel="gitlogo"] g:nth-of-type(10){--play:sick-pixel-show 320ms step-end 880ms}
    svg[data-pixel="gitlogo"]:is(:root,:hover,:active,:is(a,button,summary,label,[role=button],[role=tab],[role^=menuitem],[role=option]):is(:hover,:focus-visible) *) g{animation:var(--play)}
    }`}</style>
    <path fill="#a81c45" d="M7-1h2v1h-2zm-1 1h1v1h-1zm-1 1h1v1h-1zm-1 1h1v1h-1zm-1 1h1v1h-1zm-1 1h1v1h-1zm-1 1h1v1h-1zm-1 1h1v1h-1zm-1 1h1v2h-1z"/>
    <path fill="#ff9a7d" d="M7 0h2v1h-2zm-1 1h1v2h-1zm3 0h1v1h-1zm1 1h1v1h-1zm-6 1h2v1h-2zm7 0h1v1h-1zm-8 1h2v1h-2zm-1 1h2v1h-2zm-1 1h2v1h-2zm-1 1h2v1h-2zm0 1h1v1h-1zm1 1h1v1h-1zm1 1h1v1h-1zm1 1h1v1h-1z"/>
    <path fill="#4b1140" d="M9 0h1v1h-1zm1 1h1v1h-1zm1 1h1v1h-1zm1 1h1v1h-1zm1 1h1v1h-1zm1 1h1v1h-1zm1 1h1v1h-1zm1 1h1v2h-1zm-16 2h1v1h-1zm15 0h1v1h-1zm-14 1h1v1h-1zm13 0h1v1h-1zm-12 1h1v1h-1zm11 0h1v1h-1zm-10 1h1v1h-1zm9 0h1v1h-1zm-8 1h1v1h-1zm7 0h1v1h-1zm-6 1h1v1h-1zm5 0h1v1h-1zm-4 1h1v1h-1zm3 0h1v1h-1zm-2 1h2v1h-2z"/>
    <path fill="#fff1dd" d="M7 1h1v1h-1z"/>
    <path fill="#f9584f" d="M8 1h1v3h-1zm-1 1h1v2h-1zm2 0h1v4h-1zm1 1h1v4h-1zm-5 1h2v9h-2zm6 0h1v3h-1zm-7 1h1v7h-1zm8 0h1v3h-1zm-9 1h1v5h-1zm5 0h1v5h-1zm5 0h1v1h-1zm-11 1h1v3h-1zm7 0h1v4h-1zm-8 1h1v1h-1zm9 1h1v1h-1zm-4 4h1v1h-1z"/>
    <path fill="#de2f45" d="M12 4h1v1h-1zm1 1h1v1h-1zm0 2h2v2h-2zm-1 1h1v3h-1zm-1 1h1v3h-1zm2 0h1v1h-1zm-3 1h1v3h-1zm-1 1h1v3h-1zm-5 1h1v1h-1zm1 1h1v1h-1zm2 0h2v2h-2z"/>
    <path fill="#b11d40" d="M14 6h1v1h-1zm1 1h1v2h-1zm-1 2h1v1h-1zm-1 1h1v1h-1zm-1 1h1v1h-1zm-1 1h1v1h-1zm-1 1h1v1h-1zm-4 1h1v1h-1zm3 0h1v1h-1zm-2 1h2v1h-2z"/>
    <g><path fill="#ffffff" d="M5 2h1v1h-1zm1 1h1v1h-1zm1 1h2v2h-2zm0 2h1v7h-1zm2 0h1v1h-1zm1 1h2v2h-2zm-2 4h1v2h-1z"/></g>
    <g opacity="0"><path fill="#ffffff" d="M5 2h1v1h-1zm1 1h1v1h-1zm1 1h2v2h-2zm0 2h1v7h-1zm2 0h1v1h-1zm1 1h2v2h-2zm-2 4h1v2h-1z"/></g>
    <g opacity="0"><path fill="#ff9a7d" d="M5 2h1v1h-1z"/>
    <path fill="#f9584f" d="M6 3h1v1h-1zm1 1h2v2h-2zm0 2h1v7h-1zm2 0h1v1h-1zm1 1h2v2h-2zm-2 4h1v1h-1z"/>
    <path fill="#de2f45" d="M8 12h1v1h-1z"/></g>
    <g opacity="0"><path fill="#ffffff" d="M5 2h1v1h-1zm1 1h1v1h-1zm1 1h1v1h-1z"/>
    <path fill="#f9584f" d="M8 4h1v2h-1zm-1 1h1v8h-1zm2 1h1v1h-1zm1 1h2v2h-2zm-2 4h1v1h-1z"/>
    <path fill="#de2f45" d="M8 12h1v1h-1z"/></g>
    <g opacity="0"><path fill="#ffffff" d="M5 2h1v1h-1zm1 1h1v1h-1zm1 1h2v2h-2zm0 2h1v2h-1z"/>
    <path fill="#f9584f" d="M9 6h1v1h-1zm1 1h2v2h-2zm-3 1h1v5h-1zm1 3h1v1h-1z"/>
    <path fill="#de2f45" d="M8 12h1v1h-1z"/></g>
    <g opacity="0"><path fill="#ffffff" d="M5 2h1v1h-1zm1 1h1v1h-1zm1 1h2v2h-2zm0 2h1v6h-1z"/>
    <path fill="#f9584f" d="M9 6h1v1h-1zm1 1h2v2h-2zm-2 4h1v1h-1zm-1 1h1v1h-1z"/>
    <path fill="#de2f45" d="M8 12h1v1h-1z"/></g>
    <g opacity="0"><path fill="#ffffff" d="M5 2h1v1h-1zm1 1h1v1h-1zm1 1h2v2h-2zm0 2h1v7h-1zm1 5h1v2h-1z"/>
    <path fill="#f9584f" d="M9 6h1v1h-1zm1 1h2v2h-2z"/></g>
    <g opacity="0"><path fill="#ffffff" d="M5 2h1v1h-1zm1 1h1v1h-1zm1 1h2v2h-2zm0 2h1v7h-1zm2 0h1v1h-1zm1 1h1v1h-1zm-2 4h1v2h-1z"/>
    <path fill="#f9584f" d="M11 7h1v2h-1zm-1 1h1v1h-1z"/></g>
    <g opacity="0"><path fill="#ffffff" d="M5 2h1v1h-1zm1 1h1v1h-1zm1 1h2v2h-2zm0 2h1v7h-1zm2 0h1v1h-1zm1 1h2v2h-2zm-2 4h1v2h-1z"/></g>
    <g opacity="0"><path fill="#ffffff" d="M5 2h1v1h-1zm1 1h1v1h-1zm1 1h2v2h-2zm0 2h1v7h-1zm2 0h1v1h-1zm1 1h2v2h-2zm-2 4h1v2h-1z"/></g>
    </svg>
  );
}
