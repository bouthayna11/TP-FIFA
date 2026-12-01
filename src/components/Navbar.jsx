import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav>
      <Link to="/"><button type="button">⚽ FIFA App</button></Link>
      <Link to="/about"><button type="button">À propos</button></Link>
      <Link to="/leagues"><button type="button">Championnats</button></Link>
      <Link to="/clubs"><button type="button">Clubs</button></Link>
      <Link to="/matchs"><button type="button">Matchs</button></Link>
      <Link to="/players"><button type="button">Joueurs</button></Link>
      <Link to="/logout" style={{ marginLeft: "auto" }}>
        <button type="button">Déconnexion</button>
      </Link>
    </nav>
  );
}
