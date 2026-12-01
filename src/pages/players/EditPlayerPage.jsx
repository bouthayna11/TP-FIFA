
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { updatePlayer } from "../../redux/actions/playerAction";

function EditPlayerPage() {

  const { id } = useParams();

  const player = useSelector(state =>
    state.players.players.find(p => p.id == id)
  );

  const clubs = useSelector(state => state.clubs.clubs);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState(player?.name || "");
  const [age, setAge] = useState(player?.age || 20);
  const [position, setPosition] = useState(player?.position || "Attaquant");
  const [number, setNumber] = useState(player?.number ?? 1);
  const [country, setCountry] = useState(player?.country || "");
  const [photo, setPhoto] = useState(player?.photo || "");
  const [clubId, setClubId] = useState(player?.clubId || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedPlayer = {
      ...player,
      name: name,
      age: Number(age),
      position: position,
      number: Number(number),
      country: country,
      photo: photo,
      clubId: Number(clubId)
    };

    dispatch(updatePlayer(updatedPlayer));
    navigate("/players");
  };

  if (!player) {
    return (
      <div className="fifa-form-page">

        <div className="fifa-form-card">
          <h2>Joueur introuvable</h2>
          <Link to="/players" className="fifa-cancel-btn">
            Retour aux joueurs
          </Link>
        </div>

      </div>
    );
  }

  return (
    <div className="fifa-form-page">

      <div className="fifa-form-hero">
        <span className="fifa-label">EA SPORTS FC • MANAGEMENT</span>
        <h1>EDIT <span>PLAYER</span></h1>
        <p>Modifiez les informations de votre joueur.</p>
      </div>

      <div className="fifa-form-card">

        <div className="fifa-form-heading">
          <span className="fifa-label">MODIFICATION</span>
          <h2>{player.name}</h2>
          <p>Mettez à jour les informations du joueur.</p>
        </div>

        <form onSubmit={handleSubmit} className="fifa-player-form">

          <div className="fifa-form-group">
            <label>Nom complet</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="fifa-form-row">

            <div className="fifa-form-group">
              <label>Âge</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
              />
            </div>

            <div className="fifa-form-group">
              <label>Numéro</label>
              <input
                type="number"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                required
              />
            </div>

          </div>

          <div className="fifa-form-group">
            <label>Position</label>
            <select
              value={position}
              onChange={(e) => setPosition(e.target.value)}
            >
              <option value="Attaquant">Attaquant</option>
              <option value="Défenseur">Défenseur</option>
              <option value="Milieu">Milieu</option>
              <option value="Gardien">Gardien</option>
            </select>
          </div>

          <div className="fifa-form-group">
            <label>Pays</label>
            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
            />
          </div>

          <div className="fifa-form-group">
            <label>Photo du joueur (URL)</label>
            <input
              type="text"
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
            />
          </div>

          <div className="fifa-form-group">
            <label>Club</label>
            <select
              value={clubId}
              onChange={(e) => setClubId(e.target.value)}
              required
            >
              <option value="">-- Choisir un club --</option>

              {clubs.map(club => (
                <option key={club.id} value={club.id}>
                  {club.name}
                </option>
              ))}
            </select>
          </div>

          <div className="fifa-form-actions">

            <button type="submit" className="fifa-submit-btn">
              Enregistrer les modifications
            </button>

            <Link to="/players" className="fifa-cancel-btn">
              Annuler
            </Link>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditPlayerPage;
