"use client";

import type { SVGProps } from "react";

/*!
JavaScript by Christopher Williams (MIT).

https://github.com/voodootikigod/logo.js

The JS community logo. Use for identification without implying endorsement.

Adapted and animated in the pixel style. Unofficial. No endorsement or trademark rights implied.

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
export function PixelJavaScriptLogo({ size = 64, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" role="img" aria-label="JavaScript" data-pixel="javascriptlogo" overflow="visible" {...props}>
      <metadata>{"JavaScript by Christopher Williams (MIT).\n\nhttps://github.com/voodootikigod/logo.js\n\nThe JS community logo. Use for identification without implying endorsement.\n\nAdapted and animated in the pixel style. Unofficial. No endorsement or trademark rights implied.\n\nThe MIT License (MIT)\n\nCopyright (c) 2011 Christopher Williams <chris@iterativedesigns.com>\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in\nall copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN\nTHE SOFTWARE.\n\nSick UI animation and React wrapper only\n\nMIT License\n\nCopyright (c) 2026 Sick UI contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE."}</metadata>
    <style>{`@media (prefers-reduced-motion:no-preference){
    @keyframes sick-pixel-show{from{opacity:1}to{opacity:0}}
    @keyframes sick-pixel-hide{from{opacity:0}to{opacity:1}}
    [data-pixel="javascriptlogo"] g{--play:sick-pixel-hide 1040ms step-end}
    [data-pixel="javascriptlogo"] g:nth-of-type(2){--play:sick-pixel-show 160ms step-end}
    [data-pixel="javascriptlogo"] g:nth-of-type(3){--play:sick-pixel-show 80ms step-end 160ms}
    [data-pixel="javascriptlogo"] g:nth-of-type(4){--play:sick-pixel-show 80ms step-end 240ms}
    [data-pixel="javascriptlogo"] g:nth-of-type(5){--play:sick-pixel-show 80ms step-end 320ms}
    [data-pixel="javascriptlogo"] g:nth-of-type(6){--play:sick-pixel-show 80ms step-end 400ms}
    [data-pixel="javascriptlogo"] g:nth-of-type(7){--play:sick-pixel-show 80ms step-end 480ms}
    [data-pixel="javascriptlogo"] g:nth-of-type(8){--play:sick-pixel-show 480ms step-end 560ms}
    svg[data-pixel="javascriptlogo"]:is(:root,:hover,:active,:is(a,button,summary,label,[role=button],[role=tab],[role^=menuitem],[role=option]):is(:hover,:focus-visible) *) g{animation:var(--play)}
    }`}</style>
    <path fill="#c26a0e" d="M1-1h14v1h-14zm-1 1h1v1h-1zm-1 1h1v14h-1z"/>
    <path fill="#fff08c" d="M1 0h14v1h-14zm-1 1h1v14h-1zm2 0h6v1h-6zm-1 1h6v1h-6zm0 1h5v1h-5zm0 1h4v1h-4zm0 1h3v1h-3zm0 1h2v1h-2zm0 1h1v1h-1z"/>
    <path fill="#7a2a12" d="M15 0h1v1h-1zm1 1h1v14h-1zm-16 14h1v1h-1zm15 0h1v1h-1zm-14 1h14v1h-14z"/>
    <path fill="#fffce6" d="M1 1h1v1h-1z"/>
    <path fill="#ffd94a" d="M8 1h7v2h-7zm-1 1h1v1h-1zm-1 1h1v6h-1zm2 0h3v1h-3zm6 0h1v3h-1zm-9 1h1v5h-1zm3 0h2v7h-2zm-4 1h1v3h-1zm7 0h3v1h-3zm-8 1h1v9h-1zm10 0h1v1h-1zm-11 1h1v8h-1zm8 0h1v1h-1zm-9 1h1v7h-1zm3 2h1v2h-1zm1 1h2v2h-2zm3 0h1v1h-1zm-4 2h1v2h-1zm1 1h1v1h-1z"/>
    <path fill="#f7b521" d="M15 1h1v4h-1zm-1 5h1v9h-1zm-1 4h1v1h-1zm-4 1h2v2h-2zm-1 1h1v3h-1zm3 0h2v1h-2zm-4 1h1v2h-1zm2 0h1v2h-1zm4 0h1v2h-1zm-7 1h1v1h-1zm4 0h3v1h-3zm-9 1h4v1h-4z"/>
    <path fill="#d27a10" d="M15 5h1v10h-1zm-10 10h10v1h-10z"/>
    <path fill="#393646" d="M7 8h1v1h-1z"/>
    <g><path fill="#ffd94a" d="M7 3h1v4h-1zm4 0h3v2h-3zm-1 1h1v3h-1zm1 2h2v1h-2zm-7 2h1v2h-1zm7 0h1v1h-1zm-6 1h2v2h-2z"/>
    <path fill="#393646" d="M7 7h1v1h-1zm4 0h3v1h-3zm-1 1h1v2h-1zm-3 1h1v4h-1zm4 1h2v1h-2zm2 1h1v2h-1zm-9 1h1v1h-1zm1 1h2v1h-2zm5 0h3v1h-3z"/>
    <path fill="#f7b521" d="M12 8h2v2h-2zm-1 1h1v1h-1zm-1 1h1v1h-1zm1 1h2v1h-2z"/></g>
    <g opacity="0"><path fill="#ffd94a" d="M7 3h1v5h-1zm4 0h3v2h-3zm-1 1h1v3h-1zm1 2h2v2h-2zm-7 2h1v2h-1zm6 0h1v1h-1zm-5 1h2v2h-2z"/>
    <path fill="#f7b521" d="M13 7h1v1h-1zm-2 2h3v1h-3zm0 1h2v1h-2zm2 1h1v1h-1z"/>
    <path fill="#393646" d="M11 8h3v1h-3zm-4 1h1v4h-1zm3 0h1v2h-1zm1 2h2v1h-2zm-7 1h1v1h-1zm9 0h1v1h-1zm-8 1h2v1h-2zm5 0h3v1h-3z"/></g>
    <g opacity="0"><path fill="#ffd94a" d="M7 3h1v1h-1zm4 0h3v2h-3zm-1 1h1v3h-1zm1 2h2v2h-2zm-7 2h1v1h-1zm6 0h1v1h-1zm-5 1h2v1h-2zm2 1h1v3h-1zm-3 2h1v1h-1zm1 1h2v1h-2z"/>
    <path fill="#393646" d="M7 4h1v4h-1zm4 4h3v1h-3zm-7 1h1v1h-1zm3 0h1v1h-1zm3 0h1v2h-1zm-5 1h2v1h-2zm6 1h2v1h-2zm2 1h1v1h-1zm-3 1h3v1h-3z"/>
    <path fill="#f7b521" d="M13 7h1v1h-1zm-2 2h3v1h-3zm0 1h2v1h-2zm2 1h1v1h-1z"/></g>
    <g opacity="0"><path fill="#393646" d="M7 3h1v5h-1zm4 1h3v1h-3zm-1 1h1v2h-1zm1 2h2v1h-2zm-7 1h1v1h-1zm9 0h1v2h-1zm-8 1h2v1h-2zm5 1h3v1h-3z"/>
    <path fill="#ffd94a" d="M11 3h3v1h-3zm-1 1h1v1h-1zm1 2h2v1h-2zm-1 2h2v1h-2zm-6 1h1v1h-1zm3 0h1v4h-1zm3 0h1v1h-1zm-5 1h2v1h-2zm-1 2h1v1h-1zm1 1h2v1h-2z"/>
    <path fill="#f7b521" d="M13 7h1v1h-1zm-1 1h1v2h-1zm-1 1h1v1h-1zm0 2h3v1h-3zm2 1h1v1h-1zm-3 1h3v1h-3z"/></g>
    <g opacity="0"><path fill="#ffd94a" d="M7 3h1v5h-1zm4 1h3v1h-3zm-1 2h1v1h-1zm1 1h2v1h-2zm-7 1h1v2h-1zm6 0h2v1h-2zm-5 1h2v2h-2z"/>
    <path fill="#393646" d="M11 3h3v1h-3zm-1 1h1v2h-1zm1 2h2v1h-2zm2 1h1v2h-1zm-6 2h1v4h-1zm3 0h3v1h-3zm-6 3h1v1h-1zm1 1h2v1h-2z"/>
    <path fill="#f7b521" d="M12 8h1v1h-1zm1 1h1v1h-1zm-3 1h3v1h-3zm1 1h3v1h-3zm2 1h1v1h-1zm-3 1h3v1h-3z"/></g>
    <g opacity="0"><path fill="#ffd94a" d="M7 3h1v5h-1zm4 0h3v2h-3zm-1 1h1v3h-1zm1 2h2v2h-2zm-7 2h1v2h-1zm6 0h1v1h-1zm-5 1h2v2h-2z"/>
    <path fill="#f7b521" d="M13 7h1v1h-1zm-2 2h3v1h-3zm0 1h2v1h-2zm2 1h1v1h-1z"/>
    <path fill="#393646" d="M11 8h3v1h-3zm-4 1h1v4h-1zm3 0h1v2h-1zm1 2h2v1h-2zm-7 1h1v1h-1zm9 0h1v1h-1zm-8 1h2v1h-2zm5 0h3v1h-3z"/></g>
    <g opacity="0"><path fill="#ffd94a" d="M7 3h1v4h-1zm4 0h3v2h-3zm-1 1h1v3h-1zm1 2h2v2h-2zm-7 2h1v2h-1zm6 0h1v1h-1zm-5 1h2v2h-2z"/>
    <path fill="#393646" d="M7 7h1v1h-1zm4 1h3v1h-3zm-4 1h1v4h-1zm3 0h1v2h-1zm1 2h2v1h-2zm-7 1h1v1h-1zm9 0h1v1h-1zm-8 1h2v1h-2zm5 0h3v1h-3z"/>
    <path fill="#f7b521" d="M13 7h1v1h-1zm-2 2h3v1h-3zm0 1h2v1h-2zm2 1h1v1h-1z"/></g>
    <g opacity="0"><path fill="#ffd94a" d="M7 3h1v4h-1zm4 0h3v2h-3zm-1 1h1v3h-1zm1 2h2v1h-2zm-7 2h1v2h-1zm7 0h1v1h-1zm-6 1h2v2h-2z"/>
    <path fill="#393646" d="M7 7h1v1h-1zm4 0h3v1h-3zm-1 1h1v2h-1zm-3 1h1v4h-1zm4 1h2v1h-2zm2 1h1v2h-1zm-9 1h1v1h-1zm1 1h2v1h-2zm5 0h3v1h-3z"/>
    <path fill="#f7b521" d="M12 8h2v2h-2zm-1 1h1v1h-1zm-1 1h1v1h-1zm1 1h2v1h-2z"/></g>
    </svg>
  );
}
