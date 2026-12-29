"use client";

import type { SVGProps } from "react";

/*!
Prettier by James Long (MIT).

https://github.com/prettier/prettier-logo/blob/master/LICENSE

Based on the Prettier logo repository.

Adapted and animated in the pixel style. Unofficial. No endorsement or trademark rights implied.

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
export function PixelPrettierLogo({ size = 64, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" role="img" aria-label="Prettier" data-pixel="prettierlogo" overflow="visible" {...props}>
      <metadata>{"Prettier by James Long (MIT).\n\nhttps://github.com/prettier/prettier-logo/blob/master/LICENSE\n\nBased on the Prettier logo repository.\n\nAdapted and animated in the pixel style. Unofficial. No endorsement or trademark rights implied.\n\nCopyright 2017 James Long\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the \"Software\"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.\n\nSick UI animation and React wrapper only\n\nMIT License\n\nCopyright (c) 2026 Sick UI contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE."}</metadata>
    <style>{`@media (prefers-reduced-motion:no-preference){
    @keyframes sick-pixel-show{from{opacity:1}to{opacity:0}}
    @keyframes sick-pixel-hide{from{opacity:0}to{opacity:1}}
    [data-pixel="prettierlogo"] g{--play:sick-pixel-hide 1120ms step-end}
    [data-pixel="prettierlogo"] g:nth-of-type(2){--play:sick-pixel-show 80ms step-end}
    [data-pixel="prettierlogo"] g:nth-of-type(3){--play:sick-pixel-show 80ms step-end 80ms}
    [data-pixel="prettierlogo"] g:nth-of-type(4){--play:sick-pixel-show 240ms step-end 160ms}
    [data-pixel="prettierlogo"] g:nth-of-type(5){--play:sick-pixel-show 80ms step-end 400ms}
    [data-pixel="prettierlogo"] g:nth-of-type(6){--play:sick-pixel-show 80ms step-end 480ms}
    [data-pixel="prettierlogo"] g:nth-of-type(7){--play:sick-pixel-show 80ms step-end 560ms}
    [data-pixel="prettierlogo"] g:nth-of-type(8){--play:sick-pixel-show 80ms step-end 640ms}
    [data-pixel="prettierlogo"] g:nth-of-type(9){--play:sick-pixel-show 80ms step-end 720ms}
    [data-pixel="prettierlogo"] g:nth-of-type(10){--play:sick-pixel-show 80ms step-end 800ms}
    [data-pixel="prettierlogo"] g:nth-of-type(11){--play:sick-pixel-show 80ms step-end 880ms}
    [data-pixel="prettierlogo"] g:nth-of-type(12){--play:sick-pixel-show 160ms step-end 960ms}
    svg[data-pixel="prettierlogo"]:is(:root,:hover,:active,:is(a,button,summary,label,[role=button],[role=tab],[role^=menuitem],[role=option]):is(:hover,:focus-visible) *) g{animation:var(--play)}
    }`}</style>
    <g><path fill="#14d3ea" d="M1 1h9v1h-9zm0 8h4v1h-4zm5 0h5v1h-5zm6 0h1v1h-1z"/>
    <path fill="#d6fff5" d="M11 1h2v1h-2z"/>
    <path fill="#f7b521" d="M1 3h2v1h-2zm3 0h7v1h-7zm-3 8h1v1h-1zm2 0h6v1h-6z"/>
    <path fill="#8e4de4" d="M1 5h5v1h-5zm6 0h3v1h-3zm4 0h2v1h-2z"/>
    <path fill="#de2f45" d="M1 7h2v1h-2zm3 0h5v1h-5z"/>
    <path fill="#e868a4" d="M1 13h5v1h-5zm6 0h2v1h-2z"/></g>
    <g opacity="0"><path fill="#14d3ea" d="M1 1h9v1h-9zm0 8h4v1h-4zm5 0h5v1h-5zm6 0h1v1h-1z"/>
    <path fill="#d6fff5" d="M11 1h2v1h-2z"/>
    <path fill="#f7b521" d="M1 3h2v1h-2zm3 0h7v1h-7zm-3 8h1v1h-1zm2 0h6v1h-6z"/>
    <path fill="#8e4de4" d="M1 5h5v1h-5zm6 0h3v1h-3zm4 0h2v1h-2z"/>
    <path fill="#de2f45" d="M1 7h2v1h-2zm3 0h5v1h-5z"/>
    <path fill="#e868a4" d="M1 13h5v1h-5zm6 0h2v1h-2z"/></g>
    <g opacity="0"><path fill="#14d3ea" d="M3 1h9v1h-9zm-2 8h4v1h-4zm5 0h5v1h-5zm6 0h1v1h-1z"/>
    <path fill="#d6fff5" d="M13 1h2v1h-2z"/>
    <path fill="#f7b521" d="M0 3h2v1h-2zm3 0h7v1h-7zm0 8h1v1h-1zm2 0h6v1h-6z"/>
    <path fill="#8e4de4" d="M3 5h5v1h-5zm6 0h3v1h-3zm4 0h2v1h-2z"/>
    <path fill="#de2f45" d="M4 7h2v1h-2zm3 0h5v1h-5z"/>
    <path fill="#e868a4" d="M1 13h5v1h-5zm6 0h2v1h-2z"/></g>
    <g opacity="0"><path fill="#14d3ea" d="M3 1h9v1h-9zm-3 8h4v1h-4zm5 0h5v1h-5zm6 0h1v1h-1z"/>
    <path fill="#d6fff5" d="M13 1h2v1h-2z"/>
    <path fill="#f7b521" d="M0 3h2v1h-2zm3 0h7v1h-7zm1 8h1v1h-1zm2 0h6v1h-6z"/>
    <path fill="#8e4de4" d="M3 5h5v1h-5zm6 0h3v1h-3zm4 0h2v1h-2z"/>
    <path fill="#de2f45" d="M4 7h2v1h-2zm3 0h5v1h-5z"/>
    <path fill="#e868a4" d="M2 13h5v1h-5zm6 0h2v1h-2z"/></g>
    <g opacity="0"><path fill="#ffffff" d="M1 1h9v1h-9zm10 0h2v1h-2z"/>
    <path fill="#f7b521" d="M0 3h2v1h-2zm3 0h7v1h-7zm1 8h1v1h-1zm2 0h6v1h-6z"/>
    <path fill="#8e4de4" d="M3 5h5v1h-5zm6 0h3v1h-3zm4 0h2v1h-2z"/>
    <path fill="#de2f45" d="M4 7h2v1h-2zm3 0h5v1h-5z"/>
    <path fill="#14d3ea" d="M0 9h4v1h-4zm5 0h5v1h-5zm6 0h1v1h-1z"/>
    <path fill="#e868a4" d="M2 13h5v1h-5zm6 0h2v1h-2z"/></g>
    <g opacity="0"><path fill="#14d3ea" d="M1 1h9v1h-9zm-1 8h4v1h-4zm5 0h5v1h-5zm6 0h1v1h-1z"/>
    <path fill="#d6fff5" d="M11 1h2v1h-2z"/>
    <path fill="#ffffff" d="M1 3h2v1h-2zm3 0h7v1h-7z"/>
    <path fill="#8e4de4" d="M3 5h5v1h-5zm6 0h3v1h-3zm4 0h2v1h-2z"/>
    <path fill="#de2f45" d="M4 7h2v1h-2zm3 0h5v1h-5z"/>
    <path fill="#f7b521" d="M4 11h1v1h-1zm2 0h6v1h-6z"/>
    <path fill="#e868a4" d="M2 13h5v1h-5zm6 0h2v1h-2z"/></g>
    <g opacity="0"><path fill="#14d3ea" d="M1 1h9v1h-9zm-1 8h4v1h-4zm5 0h5v1h-5zm6 0h1v1h-1z"/>
    <path fill="#d6fff5" d="M11 1h2v1h-2z"/>
    <path fill="#f7b521" d="M1 3h2v1h-2zm3 0h7v1h-7zm0 8h1v1h-1zm2 0h6v1h-6z"/>
    <path fill="#ffffff" d="M1 5h5v1h-5zm6 0h3v1h-3zm4 0h2v1h-2z"/>
    <path fill="#de2f45" d="M4 7h2v1h-2zm3 0h5v1h-5z"/>
    <path fill="#e868a4" d="M2 13h5v1h-5zm6 0h2v1h-2z"/></g>
    <g opacity="0"><path fill="#14d3ea" d="M1 1h9v1h-9zm-1 8h4v1h-4zm5 0h5v1h-5zm6 0h1v1h-1z"/>
    <path fill="#d6fff5" d="M11 1h2v1h-2z"/>
    <path fill="#f7b521" d="M1 3h2v1h-2zm3 0h7v1h-7zm0 8h1v1h-1zm2 0h6v1h-6z"/>
    <path fill="#8e4de4" d="M1 5h5v1h-5zm6 0h3v1h-3zm4 0h2v1h-2z"/>
    <path fill="#ffffff" d="M1 7h2v1h-2zm3 0h5v1h-5z"/>
    <path fill="#e868a4" d="M2 13h5v1h-5zm6 0h2v1h-2z"/></g>
    <g opacity="0"><path fill="#14d3ea" d="M1 1h9v1h-9z"/>
    <path fill="#d6fff5" d="M11 1h2v1h-2z"/>
    <path fill="#f7b521" d="M1 3h2v1h-2zm3 0h7v1h-7zm0 8h1v1h-1zm2 0h6v1h-6z"/>
    <path fill="#8e4de4" d="M1 5h5v1h-5zm6 0h3v1h-3zm4 0h2v1h-2z"/>
    <path fill="#de2f45" d="M1 7h2v1h-2zm3 0h5v1h-5z"/>
    <path fill="#ffffff" d="M1 9h4v1h-4zm5 0h5v1h-5zm6 0h1v1h-1z"/>
    <path fill="#e868a4" d="M2 13h5v1h-5zm6 0h2v1h-2z"/></g>
    <g opacity="0"><path fill="#14d3ea" d="M1 1h9v1h-9zm0 8h4v1h-4zm5 0h5v1h-5zm6 0h1v1h-1z"/>
    <path fill="#d6fff5" d="M11 1h2v1h-2z"/>
    <path fill="#f7b521" d="M1 3h2v1h-2zm3 0h7v1h-7z"/>
    <path fill="#8e4de4" d="M1 5h5v1h-5zm6 0h3v1h-3zm4 0h2v1h-2z"/>
    <path fill="#de2f45" d="M1 7h2v1h-2zm3 0h5v1h-5z"/>
    <path fill="#ffffff" d="M1 11h1v1h-1zm2 0h6v1h-6z"/>
    <path fill="#e868a4" d="M2 13h5v1h-5zm6 0h2v1h-2z"/></g>
    <g opacity="0"><path fill="#14d3ea" d="M1 1h9v1h-9zm0 8h4v1h-4zm5 0h5v1h-5zm6 0h1v1h-1z"/>
    <path fill="#d6fff5" d="M11 1h2v1h-2z"/>
    <path fill="#f7b521" d="M1 3h2v1h-2zm3 0h7v1h-7zm-3 8h1v1h-1zm2 0h6v1h-6z"/>
    <path fill="#8e4de4" d="M1 5h5v1h-5zm6 0h3v1h-3zm4 0h2v1h-2z"/>
    <path fill="#de2f45" d="M1 7h2v1h-2zm3 0h5v1h-5z"/>
    <path fill="#ffffff" d="M1 13h5v1h-5zm6 0h2v1h-2z"/></g>
    <g opacity="0"><path fill="#14d3ea" d="M1 1h9v1h-9zm0 8h4v1h-4zm5 0h5v1h-5zm6 0h1v1h-1z"/>
    <path fill="#d6fff5" d="M11 1h2v1h-2z"/>
    <path fill="#f7b521" d="M1 3h2v1h-2zm3 0h7v1h-7zm-3 8h1v1h-1zm2 0h6v1h-6z"/>
    <path fill="#8e4de4" d="M1 5h5v1h-5zm6 0h3v1h-3zm4 0h2v1h-2z"/>
    <path fill="#de2f45" d="M1 7h2v1h-2zm3 0h5v1h-5z"/>
    <path fill="#e868a4" d="M1 13h5v1h-5zm6 0h2v1h-2z"/></g>
    </svg>
  );
}
