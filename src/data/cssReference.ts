export type CssPropertyReference = {
  name: string;
  description: string;
  example: string;
  category: string;
};

export const cssProperties: CssPropertyReference[] = [
  { name: 'color', description: 'Couleur du texte', example: 'color: #333;', category: 'Texte' },
  { name: 'font-size', description: 'Taille de la police', example: 'font-size: 16px;', category: 'Texte' },
  { name: 'font-family', description: 'Police de caracteres', example: 'font-family: Arial, sans-serif;', category: 'Texte' },
  { name: 'font-weight', description: 'Epaisseur du texte', example: 'font-weight: bold;', category: 'Texte' },
  { name: 'font-style', description: 'Style de police', example: 'font-style: italic;', category: 'Texte' },
  { name: 'text-align', description: 'Alignement du texte', example: 'text-align: center;', category: 'Texte' },
  { name: 'text-decoration', description: 'Decoration du texte', example: 'text-decoration: underline;', category: 'Texte' },
  { name: 'line-height', description: 'Hauteur de ligne', example: 'line-height: 1.5;', category: 'Texte' },
  { name: 'letter-spacing', description: 'Espacement entre lettres', example: 'letter-spacing: 2px;', category: 'Texte' },
  { name: 'text-transform', description: 'Transformation du texte', example: 'text-transform: uppercase;', category: 'Texte' },
  { name: 'background-color', description: 'Couleur de fond', example: 'background-color: #f5f5f5;', category: 'Fond' },
  { name: 'background-image', description: 'Image de fond', example: 'background-image: url("image.jpg");', category: 'Fond' },
  { name: 'background-size', description: 'Taille de l image de fond', example: 'background-size: cover;', category: 'Fond' },
  { name: 'background-position', description: 'Position de l image de fond', example: 'background-position: center;', category: 'Fond' },
  { name: 'background', description: 'Degrade ou fond complet', example: 'background: linear-gradient(135deg, #ffd66b, #f1b248);', category: 'Fond' },
  { name: 'width', description: 'Largeur', example: 'width: 100%;', category: 'Boite' },
  { name: 'height', description: 'Hauteur', example: 'height: 200px;', category: 'Boite' },
  { name: 'max-width', description: 'Largeur maximale', example: 'max-width: 1200px;', category: 'Boite' },
  { name: 'min-height', description: 'Hauteur minimale', example: 'min-height: 100vh;', category: 'Boite' },
  { name: 'padding', description: 'Espacement interieur', example: 'padding: 16px;', category: 'Boite' },
  { name: 'padding-top', description: 'Espace interieur au-dessus du contenu', example: 'padding-top: 16px;', category: 'Boite' },
  { name: 'padding-right', description: 'Espace interieur a droite du contenu', example: 'padding-right: 12px;', category: 'Boite' },
  { name: 'padding-bottom', description: 'Espace interieur en dessous du contenu', example: 'padding-bottom: 24px;', category: 'Boite' },
  { name: 'padding-left', description: 'Espace interieur a gauche du contenu', example: 'padding-left: 12px;', category: 'Boite' },
  { name: 'margin', description: 'Espacement exterieur', example: 'margin: 0 auto;', category: 'Boite' },
  { name: 'margin-top', description: 'Marge au-dessus de l element', example: 'margin-top: 16px;', category: 'Boite' },
  { name: 'margin-right', description: 'Marge a droite de l element', example: 'margin-right: 12px;', category: 'Boite' },
  { name: 'margin-bottom', description: 'Marge en dessous de l element', example: 'margin-bottom: 24px;', category: 'Boite' },
  { name: 'margin-left', description: 'Marge a gauche de l element', example: 'margin-left: 12px;', category: 'Boite' },
  { name: 'border', description: 'Bordure', example: 'border: 1px solid #ddd;', category: 'Boite' },
  { name: 'border-radius', description: 'Coins arrondis', example: 'border-radius: 8px;', category: 'Boite' },
  { name: 'box-shadow', description: 'Ombre portee', example: 'box-shadow: 0 2px 8px rgba(0,0,0,0.15);', category: 'Boite' },
  { name: 'box-sizing', description: 'Modele de boite', example: 'box-sizing: border-box;', category: 'Boite' },
  { name: 'display: block', description: 'Element en bloc sur toute la largeur', example: 'display: block;', category: 'Boite' },
  { name: 'display: inline', description: 'Element en ligne sans retour automatique', example: 'display: inline;', category: 'Boite' },
  { name: 'display: inline-block', description: 'Element en ligne avec dimensions possibles', example: 'display: inline-block;', category: 'Boite' },
  { name: 'display: none', description: 'Masque completement l element', example: 'display: none;', category: 'Boite' },
  { name: 'display: flex', description: 'Active le mode flexbox', example: 'display: flex;', category: 'Flexbox' },
  { name: 'flex-direction', description: 'Direction des elements flex', example: 'flex-direction: row;', category: 'Flexbox' },
  { name: 'justify-content', description: 'Alignement horizontal', example: 'justify-content: center;', category: 'Flexbox' },
  { name: 'align-items', description: 'Alignement vertical', example: 'align-items: center;', category: 'Flexbox' },
  { name: 'flex-wrap', description: 'Retour a la ligne', example: 'flex-wrap: wrap;', category: 'Flexbox' },
  { name: 'gap', description: 'Espace entre elements', example: 'gap: 16px;', category: 'Flexbox' },
  { name: 'flex', description: 'Agrandissement ou reduction', example: 'flex: 1;', category: 'Flexbox' },
  { name: 'display: grid', description: 'Active le mode grille', example: 'display: grid;', category: 'Grid' },
  { name: 'grid-template-columns', description: 'Colonnes de la grille', example: 'grid-template-columns: repeat(3, 1fr);', category: 'Grid' },
  { name: 'grid-template-rows', description: 'Lignes de la grille', example: 'grid-template-rows: auto 1fr auto;', category: 'Grid' },
  { name: 'grid-gap', description: 'Espace entre cellules', example: 'grid-gap: 16px;', category: 'Grid' },
  { name: 'grid-column', description: 'Etalement sur colonnes', example: 'grid-column: 1 / 3;', category: 'Grid' },
  { name: 'position', description: 'Type de positionnement', example: 'position: relative;', category: 'Position' },
  { name: 'top / left', description: 'Decalage depuis le haut ou la gauche', example: 'top: 0; left: 0;', category: 'Position' },
  { name: 'z-index', description: 'Ordre d empilement', example: 'z-index: 10;', category: 'Position' },
  { name: 'overflow', description: 'Gestion du debordement', example: 'overflow: hidden;', category: 'Position' },
  { name: 'opacity', description: 'Transparence', example: 'opacity: 0.8;', category: 'Effets' },
  { name: 'transition', description: 'Animation de transition', example: 'transition: all 0.3s ease;', category: 'Effets' },
  { name: 'transform', description: 'Transformation 2D ou 3D', example: 'transform: translateX(10px) rotate(45deg);', category: 'Effets' },
  { name: 'cursor', description: 'Apparence du curseur', example: 'cursor: pointer;', category: 'Effets' },
  {
    name: '@media (max-width: 768px)',
    description: 'Applique des styles selon la largeur de l ecran',
    example: `@media (max-width: 768px) {
  .container {
    padding: 12px;
  }
}`,
    category: 'Responsive',
  },
  {
    name: '@media (min-width: 1024px)',
    description: 'Applique des styles a partir d une grande largeur',
    example: `@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}`,
    category: 'Responsive',
  },
  {
    name: '@media orientation',
    description: 'Adapte les styles selon portrait ou paysage',
    example: `@media (orientation: landscape) {
  body {
    padding: 24px;
  }
}`,
    category: 'Responsive',
  },
];

export const cssCategories = ['Tous', ...Array.from(new Set(cssProperties.map((prop) => prop.category)))];
