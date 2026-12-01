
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
      <div className="container">
        <p>Joueur introuvable.</p>
        <Link to="/players">Retour aux joueurs</Link>
      </div>
    );
  }

  return (
    <div className="container">

      <h2>Modifier un joueur</h2>

      <form onSubmit={handleSubmit} className="form-container">

        <div className="form-group">
          <label>Nom</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Âge</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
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

        <div className="form-group">
          <label>Numéro</label>
          <input
            type="number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Pays</label>
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Photo (URL)</label>
          <input
            type="text"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
          />
        </div>

        <div className="form-group">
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

        <button type="submit" className="btn btn-primary">
          Modifier
        </button>

        <Link to="/players" className="btn btn-secondary">
          Retour aux joueurs
        </Link>

      </form>

    </div>
  );
}

export default EditPlayerPage;
