import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <header className="title"><h1>Page introuvable</h1></header>
      <p>Cet élément n’existe pas ou a été supprimé. <Link href="/admin">Revenir à l’accueil</Link></p>
    </>
  );
}
