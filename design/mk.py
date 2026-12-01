K_INNER='''<circle cx="60" cy="60" r="44" fill="none" stroke="{acc}" stroke-width="4"/><rect x="37" y="30" width="11" height="60" rx="3" fill="{ink}"/><line x1="51" y1="62" x2="78" y2="88" stroke="{ink}" stroke-width="10" stroke-linecap="round"/><line x1="51" y1="58" x2="72" y2="39" stroke="{ink}" stroke-width="10" stroke-linecap="round"/><polygon points="88,24 66,30 82,46" fill="{ink}"/>'''
FAROL='''<polygon points="60,40 8,26 8,52" fill="{acc}" opacity=".35"/><circle cx="88" cy="28" r="10" fill="{acc}"/><circle cx="93" cy="24" r="9" fill="{bg}"/><circle cx="104" cy="46" r="2" fill="{ink}"/><circle cx="74" cy="18" r="1.8" fill="{ink}"/><polygon points="48,32 60,22 72,32" fill="{ink}"/><rect x="51" y="32" width="18" height="14" rx="2" fill="{acc}"/><polygon points="49,48 71,48 77,98 43,98" fill="{ink}"/><polygon points="46.5,68 73.5,68 74.6,78 45.4,78" fill="{gr}"/><rect x="35" y="98" width="50" height="5" rx="2" fill="{ink}"/><path d="M14 110 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t12 0" stroke="{acc}" stroke-width="3" fill="none" stroke-linecap="round"/>'''
D=dict(bg="#0b0b10",ink="#b8c2d4",acc="#d36bff",gr="#3a3a48")
Lt=dict(bg="#E3D4FF",ink="#2b1d4a",acc="#7b5cd6",gr="#d9d9e0")
def svg(w,h,body): return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{body}</svg>'
# icon-only: full square bg + K (scale 1024/120 with inner padding)
open("icon-only.svg","w").write(svg(1024,1024,f'<rect width="1024" height="1024" fill="{D["bg"]}"/><g transform="translate(112,112) scale(6.6667)">{K_INNER.format(**D)}</g>'))
# foreground: transparent, K in safe zone (~62% of canvas)
open("icon-foreground.svg","w").write(svg(1024,1024,f'<g transform="translate(212,212) scale(5)">{K_INNER.format(**D)}</g>'))
open("icon-background.svg","w").write(svg(1024,1024,f'<rect width="1024" height="1024" fill="{D["bg"]}"/>'))
open("splash-dark.svg","w").write(svg(2732,2732,f'<rect width="2732" height="2732" fill="{D["bg"]}"/><g transform="translate(1066,1066) scale(5)">{FAROL.format(**D)}</g>'))
open("splash.svg","w").write(svg(2732,2732,f'<rect width="2732" height="2732" fill="{Lt["bg"]}"/><g transform="translate(1066,1066) scale(5)">{FAROL.format(**Lt)}</g>'))
