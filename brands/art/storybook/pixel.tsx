"use client";

import type { SVGProps } from "react";

/*!
Storybook by Storybooks (MIT).

https://github.com/storybookjs/brand

Based on the Storybook brand repository.

Adapted and animated in the pixel style. Unofficial. No endorsement or trademark rights implied.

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
export function PixelStorybookLogo({ size = 64, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" role="img" aria-label="Storybook" data-pixel="storybooklogo" overflow="visible" {...props}>
      <metadata>{"Storybook by Storybooks (MIT).\n\nhttps://github.com/storybookjs/brand\n\nBased on the Storybook brand repository.\n\nAdapted and animated in the pixel style. Unofficial. No endorsement or trademark rights implied.\n\nMIT License\n\nCopyright (c) 2017 Storybooks\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n\nSick UI animation and React wrapper only\n\nMIT License\n\nCopyright (c) 2026 Sick UI contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE."}</metadata>
    <style>{`@media (prefers-reduced-motion:no-preference){
    @keyframes sick-pixel-show{from{opacity:1}to{opacity:0}}
    @keyframes sick-pixel-hide{from{opacity:0}to{opacity:1}}
    [data-pixel="storybooklogo"] g{--play:sick-pixel-hide 1040ms step-end}
    [data-pixel="storybooklogo"] g:nth-of-type(2){--play:sick-pixel-show 80ms step-end}
    [data-pixel="storybooklogo"] g:nth-of-type(3){--play:sick-pixel-show 80ms step-end 80ms}
    [data-pixel="storybooklogo"] g:nth-of-type(4){--play:sick-pixel-show 400ms step-end 160ms}
    [data-pixel="storybooklogo"] g:nth-of-type(5){--play:sick-pixel-show 80ms step-end 560ms}
    [data-pixel="storybooklogo"] g:nth-of-type(6){--play:sick-pixel-show 80ms step-end 640ms}
    [data-pixel="storybooklogo"] g:nth-of-type(7){--play:sick-pixel-show 80ms step-end 720ms}
    [data-pixel="storybooklogo"] g:nth-of-type(8){--play:sick-pixel-show 240ms step-end 800ms}
    svg[data-pixel="storybooklogo"]:is(:root,:hover,:active,:is(a,button,summary,label,[role=button],[role=tab],[role^=menuitem],[role=option]):is(:hover,:focus-visible) *) g{animation:var(--play)}
    }`}</style>
    <g><path fill="#ab3c80" d="M2 0h9v1h-9zm11 0h1v1h-1zm-12 1h1v13h-1z"/>
    <path fill="#ffffff" d="M11 0h2v3h-2zm-5 4h3v1h-3zm-1 1h1v2h-1zm4 0h1v1h-1zm-3 2h3v1h-3zm3 1h1v2h-1zm-4 1h1v1h-1zm1 1h3v1h-3z"/>
    <path fill="#ffc8d8" d="M2 1h9v1h-9zm0 1h1v12h-1zm2 0h4v1h-4zm-1 1h4v1h-4zm0 1h3v1h-3zm0 1h2v1h-2zm0 1h1v1h-1z"/>
    <path fill="#e868a4" d="M13 1h1v4h-1zm-1 6h1v7h-1zm-1 1h1v6h-1zm-1 1h1v5h-1zm-1 1h1v4h-1zm-1 1h1v3h-1zm-1 1h1v2h-1zm-4 2h3v1h-3z"/>
    <path fill="#4a1550" d="M14 1h1v14h-1zm-12 13h1v1h-1zm1 1h11v1h-11z"/>
    <path fill="#fff3f5" d="M3 2h1v1h-1z"/>
    <path fill="#fa9ac0" d="M8 2h3v2h-3zm-1 1h1v1h-1zm4 0h2v4h-2zm-2 1h2v1h-2zm-3 1h3v2h-3zm4 0h1v4h-1zm-6 1h1v8h-1zm5 0h1v2h-1zm-6 1h1v7h-1zm2 0h1v2h-1zm6 0h1v1h-1zm-5 1h3v2h-3zm-1 2h1v4h-1zm1 1h2v1h-2zm0 1h1v2h-1z"/>
    <path fill="#b83f86" d="M13 5h1v10h-1zm-7 9h7v1h-7z"/></g>
    <g opacity="0"><path fill="#ab3c80" d="M2 0h7v1h-7zm8 0h1v1h-1zm-9 1h1v13h-1z"/>
    <path fill="#ffffff" d="M9 0h1v3h-1zm-4 4h2v1h-2zm-1 1h1v2h-1zm3 0h1v1h-1zm-2 2h2v1h-2zm2 1h1v2h-1zm-3 1h1v1h-1zm1 1h2v1h-2z"/>
    <path fill="#ffc8d8" d="M2 1h7v1h-7zm0 1h1v12h-1zm2 0h2v2h-2zm-1 1h1v4h-1zm1 1h1v1h-1z"/>
    <path fill="#e868a4" d="M10 1h1v4h-1zm-1 6h1v7h-1zm-1 2h1v5h-1zm-1 1h1v4h-1zm-1 1h1v3h-1zm-3 3h2v1h-2z"/>
    <path fill="#4a1550" d="M11 1h1v14h-1zm-9 13h1v1h-1zm1 1h8v1h-8z"/>
    <path fill="#fff3f5" d="M3 2h1v1h-1z"/>
    <path fill="#fa9ac0" d="M6 2h3v2h-3zm3 1h1v4h-1zm-2 1h2v1h-2zm-2 1h2v2h-2zm3 0h1v4h-1zm-1 1h1v2h-1zm-4 1h2v2h-2zm2 1h2v2h-2zm-2 1h1v5h-1zm1 1h1v4h-1zm1 1h1v3h-1z"/>
    <path fill="#b83f86" d="M10 5h1v10h-1zm-5 9h5v1h-5z"/></g>
    <g opacity="0"><path fill="#ab3c80" d="M3 0h3v1h-3zm-1 1h1v14h-1z"/>
    <path fill="#ffffff" d="M6 0h1v3h-1zm2 1h5v1h-5zm-4 3h1v1h-1zm1 1h1v1h-1zm-1 2h1v1h-1zm1 1h1v2h-1zm-1 2h1v1h-1z"/>
    <path fill="#8d97c6" d="M7 0h7v1h-7z"/>
    <path fill="#ffc8d8" d="M3 1h3v1h-3zm0 1h2v2h-2zm0 2h1v2h-1z"/>
    <path fill="#4a1550" d="M7 1h1v14h-1zm-4 14h4v1h-4z"/>
    <path fill="#dbe2f2" d="M13 1h1v4h-1zm-1 6h1v7h-1zm-1 1h1v6h-1zm-1 1h1v5h-1zm-1 2h1v3h-1zm-1 1h1v2h-1z"/>
    <path fill="#4a4f8a" d="M14 1h1v14h-1zm-7 14h7v1h-7z"/>
    <path fill="#fa9ac0" d="M5 2h1v3h-1zm1 1h1v5h-1zm-2 2h1v2h-1zm-1 1h1v8h-1zm2 0h1v2h-1zm-1 2h1v2h-1zm0 3h1v3h-1z"/>
    <path fill="#eef2fb" d="M8 2h5v5h-5zm0 5h4v1h-4zm0 1h3v1h-3zm0 1h2v2h-2zm0 2h1v1h-1z"/>
    <path fill="#b9c3e2" d="M13 5h1v10h-1zm-5 9h5v1h-5z"/>
    <path fill="#e868a4" d="M6 8h1v6h-1zm-1 2h1v4h-1zm-2 4h1v1h-1z"/>
    <path fill="#b83f86" d="M4 14h3v1h-3z"/></g>
    <g opacity="0"><path fill="#ab3c80" d="M3 0h2v1h-2zm-1 1h1v14h-1z"/>
    <path fill="#8d97c6" d="M5 0h9v1h-9z"/>
    <path fill="#ffc8d8" d="M3 1h2v1h-2zm0 1h1v3h-1z"/>
    <path fill="#4a1550" d="M5 1h1v14h-1zm-2 14h2v1h-2z"/>
    <path fill="#ffffff" d="M6 1h7v1h-7zm0 1h2v1h-2zm0 1h1v2h-1zm-3 2h1v2h-1zm0 4h1v1h-1z"/>
    <path fill="#dbe2f2" d="M13 1h1v4h-1zm-1 6h1v7h-1zm-1 1h1v6h-1zm-1 1h1v5h-1zm-1 2h1v3h-1zm-1 1h1v2h-1zm-1 1h1v1h-1z"/>
    <path fill="#4a4f8a" d="M14 1h1v14h-1zm-9 14h9v1h-9z"/>
    <path fill="#fa9ac0" d="M4 2h1v7h-1zm-1 5h1v2h-1zm0 3h1v4h-1z"/>
    <path fill="#eef2fb" d="M8 2h5v5h-5zm-1 1h1v10h-1zm-1 2h1v9h-1zm2 2h4v1h-4zm0 1h3v1h-3zm0 1h2v2h-2zm0 2h1v1h-1z"/>
    <path fill="#b9c3e2" d="M13 5h1v10h-1zm-7 9h7v1h-7z"/>
    <path fill="#e868a4" d="M4 9h1v5h-1zm-1 5h1v1h-1z"/>
    <path fill="#b83f86" d="M4 14h1v1h-1z"/></g>
    <g opacity="0"><path fill="#ab3c80" d="M2 0h5v1h-5zm-1 1h1v13h-1z"/>
    <path fill="#ffffff" d="M7 0h1v3h-1zm2 1h4v1h-4zm-5 3h2v1h-2zm0 3h2v1h-2zm0 3h2v1h-2z"/>
    <path fill="#8d97c6" d="M8 0h6v1h-6z"/>
    <path fill="#ffc8d8" d="M2 1h5v1h-5zm0 1h3v2h-3zm0 2h2v2h-2zm0 2h1v8h-1z"/>
    <path fill="#4a1550" d="M8 1h1v14h-1zm-6 13h1v1h-1zm1 1h5v1h-5z"/>
    <path fill="#dbe2f2" d="M13 1h1v4h-1zm-1 6h1v7h-1zm-1 1h1v6h-1zm-1 1h1v5h-1zm-1 2h1v3h-1z"/>
    <path fill="#4a4f8a" d="M14 1h1v14h-1zm-6 14h6v1h-6z"/>
    <path fill="#fa9ac0" d="M5 2h2v2h-2zm2 1h1v4h-1zm-1 1h1v5h-1zm-2 1h2v2h-2zm-1 1h1v8h-1zm1 2h2v2h-2zm0 3h1v3h-1z"/>
    <path fill="#eef2fb" d="M9 2h4v5h-4zm0 5h3v1h-3zm0 1h2v1h-2zm0 1h1v2h-1z"/>
    <path fill="#b9c3e2" d="M13 5h1v10h-1zm-4 9h4v1h-4z"/>
    <path fill="#e868a4" d="M7 7h1v7h-1zm-1 2h1v5h-1zm-1 2h1v3h-1zm-2 3h1v1h-1z"/>
    <path fill="#b83f86" d="M4 14h4v1h-4z"/></g>
    <g opacity="0"><path fill="#ab3c80" d="M2 0h9v1h-9zm11 0h1v1h-1zm-12 1h1v13h-1z"/>
    <path fill="#ffffff" d="M11 0h2v3h-2zm-5 4h3v1h-3zm-1 1h1v2h-1zm4 0h1v1h-1zm-3 2h3v1h-3zm3 1h1v2h-1zm-4 1h1v1h-1zm1 1h3v1h-3z"/>
    <path fill="#ffc8d8" d="M2 1h9v1h-9zm0 1h1v12h-1zm2 0h4v1h-4zm-1 1h4v1h-4zm0 1h3v1h-3zm0 1h2v1h-2zm0 1h1v1h-1z"/>
    <path fill="#e868a4" d="M13 1h1v4h-1zm-1 6h1v7h-1zm-1 1h1v6h-1zm-1 1h1v5h-1zm-1 1h1v4h-1zm-1 1h1v3h-1zm-1 1h1v2h-1zm-4 2h3v1h-3z"/>
    <path fill="#4a1550" d="M14 1h1v14h-1zm-12 13h1v1h-1zm1 1h11v1h-11z"/>
    <path fill="#fff3f5" d="M3 2h1v1h-1z"/>
    <path fill="#fa9ac0" d="M8 2h3v2h-3zm-1 1h1v1h-1zm4 0h2v4h-2zm-2 1h2v1h-2zm-3 1h3v2h-3zm4 0h1v4h-1zm-6 1h1v8h-1zm5 0h1v2h-1zm-6 1h1v7h-1zm2 0h1v2h-1zm6 0h1v1h-1zm-5 1h3v2h-3zm-1 2h1v4h-1zm1 1h2v1h-2zm0 1h1v2h-1z"/>
    <path fill="#b83f86" d="M13 5h1v10h-1zm-7 9h7v1h-7z"/></g>
    <g opacity="0"><path fill="#8d97c6" d="M2 0h9v1h-9zm11 0h1v1h-1zm-12 1h1v13h-1zm13 0h1v14h-1zm-12 13h1v1h-1zm1 1h11v1h-11z"/>
    <path fill="#ffffff" d="M11 0h2v15h-2zm-9 1h9v13h-9zm11 0h1v14h-1zm-10 13h8v1h-8z"/></g>
    <g opacity="0"><path fill="#ab3c80" d="M2 0h9v1h-9zm11 0h1v1h-1zm-12 1h1v13h-1z"/>
    <path fill="#ffffff" d="M11 0h2v3h-2zm-5 4h3v1h-3zm-1 1h1v2h-1zm4 0h1v1h-1zm-3 2h3v1h-3zm3 1h1v2h-1zm-4 1h1v1h-1zm1 1h3v1h-3z"/>
    <path fill="#ffc8d8" d="M2 1h9v1h-9zm0 1h1v12h-1zm2 0h4v1h-4zm-1 1h4v1h-4zm0 1h3v1h-3zm0 1h2v1h-2zm0 1h1v1h-1z"/>
    <path fill="#e868a4" d="M13 1h1v4h-1zm-1 6h1v7h-1zm-1 1h1v6h-1zm-1 1h1v5h-1zm-1 1h1v4h-1zm-1 1h1v3h-1zm-1 1h1v2h-1zm-4 2h3v1h-3z"/>
    <path fill="#4a1550" d="M14 1h1v14h-1zm-12 13h1v1h-1zm1 1h11v1h-11z"/>
    <path fill="#fff3f5" d="M3 2h1v1h-1z"/>
    <path fill="#fa9ac0" d="M8 2h3v2h-3zm-1 1h1v1h-1zm4 0h2v4h-2zm-2 1h2v1h-2zm-3 1h3v2h-3zm4 0h1v4h-1zm-6 1h1v8h-1zm5 0h1v2h-1zm-6 1h1v7h-1zm2 0h1v2h-1zm6 0h1v1h-1zm-5 1h3v2h-3zm-1 2h1v4h-1zm1 1h2v1h-2zm0 1h1v2h-1z"/>
    <path fill="#b83f86" d="M13 5h1v10h-1zm-7 9h7v1h-7z"/></g>
    </svg>
  );
}
