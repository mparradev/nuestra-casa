export function FinalPage() {
 return <section className="final-page" aria-label="Ilustracion de la pareja y el gato">
  <p className="final-kicker">JUNTOS EN NUESTRO PEQUENO MUNDO</p>
  <svg className="final-art" viewBox="0 0 160 100" role="img" aria-label="Una chica, un chico de pelo negro y un gato negro juntos" shapeRendering="crispEdges">
   <rect x="0" y="0" width="160" height="100" fill="#f4ddc7"/>
   <rect x="0" y="80" width="160" height="20" fill="#adc59d"/>
   <path d="M74 22h4v-4h5v4h4v5h-4v4h-5v-4h-4z" fill="#c96f72"/>
   <path d="M30 35h3v-3h3v3h3v3h-3v3h-3v-3h-3zM123 23h3v-3h3v3h3v3h-3v3h-3v-3h-3z" fill="#dba28c"/>
   {/* The girl shares the colors and silhouette of the playable character. */}
   <g transform="translate(40 35)">
    <path d="M4 2h18v4h4v19h-4v8H4v-8H0V7h4z" fill="#513c3d"/>
    <rect x="5" y="9" width="16" height="17" fill="#e6ad8d"/>
    <path d="M5 4h16v5H5zM1 8h5v16H1z" fill="#513c3d"/>
    <path d="M8 16h2v2H8zM16 16h2v2h-2z" fill="#513c3d"/>
    <path d="M4 26h18v15H4zM1 29h4v10H1zM21 29h4v10h-4z" fill="#c75f68"/>
    <path d="M5 41h6v8H5zM15 41h6v8h-6z" fill="#704c59"/>
   </g>
   {/* A boy with black hair and a matching pixel-art silhouette. */}
   <g transform="translate(88 35)">
    <path d="M4 2h18v4h4v12h-4v-5H4v5H0V7h4z" fill="#24242b"/>
    <rect x="5" y="9" width="16" height="17" fill="#e6ad8d"/>
    <path d="M4 5h18v6H4zM2 9h5v5H2z" fill="#24242b"/>
    <path d="M8 16h2v2H8zM16 16h2v2h-2z" fill="#513c3d"/>
    <path d="M4 26h18v15H4zM1 29h4v10H1zM21 29h4v10h-4z" fill="#6e8791"/>
    <path d="M5 41h6v8H5zM15 41h6v8h-6z" fill="#514a55"/>
   </g>
   {/* Black cat with the same golden eyes as the companion. */}
   <g transform="translate(69 68)" fill="#25252d">
    <path d="M3 6h18v10H3zM2 3h10v10H2zM2 0h3v5H2zM9 0h3v5H9zM5 15h3v3H5zM17 15h3v3h-3zM21 4h3v9h-3zM24 2h3v4h-3z"/>
    <path d="M4 6h2v2H4zM9 6h2v2H9z" fill="#d8d595"/>
   </g>
   <path d="M12 79h2v-5h2v5h2v2h-6zM140 79h2v-6h2v6h2v2h-6z" fill="#e6a5a0"/>
  </svg>
  <h2>Te amo</h2>
  <p>Por todos nuestros recuerdos y por los que todavia nos esperan.</p>
 </section>;
}
