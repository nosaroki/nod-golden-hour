/* Titre qui s'écrit lettre par lettre, avec un curseur qui clignote, comme tapé au clavier.
   Tout est en CSS : le texte complet est dans la page dès le départ (Google, lecteurs d'écran),
   seules les lettres apparaissent l'une après l'autre. */
const PAS = 55; // millisecondes entre deux lettres
const DEPART = 400;

export default function TitreTape({ texte, className }: { texte: string; className?: string }) {
  const lettres = Array.from(texte);
  return (
    <h1 className={'tape' + (className ? ' ' + className : '')} aria-label={texte}>
      <span aria-hidden="true">
        {lettres.map((c, i) => (
          <span className="tape__c" key={i} style={{ ['--d' as string]: `${DEPART + i * PAS}ms` }}>{c}</span>
        ))}
        <span className="tape__curseur" style={{ ['--d' as string]: `${DEPART + lettres.length * PAS}ms` }} />
      </span>
    </h1>
  );
}
