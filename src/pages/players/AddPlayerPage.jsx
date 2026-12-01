
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { addPlayer } from "../../redux/actions/playerAction";

function AddPlayerPage() {

  const clubs = useSelector(state => state.clubs.clubs);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [age, setAge] = useState(20);
  const [position, setPosition] = useState("Attaquant");
  const [number, setNumber] = useState(1);
  const [country, setCountry] = useState("");
  const [photo, setPhoto] = useState("");
  const [clubId, setClubId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPlayer = {
      id: Date.now(),
      name: name,
      age: Number(age),
      position: position,
      number: Number(number),
      country: country,
      photo: photo,
      clubId: Number(clubId)
    };

    dispatch(addPlayer(newPlayer));

    navigate("/players");
  };

  return (
    <div className="fifa-form-page">

      <div className="fifa-form-hero">
        <span className="fifa-label">EA SPORTS FC • MANAGEMENT</span>
        <h1>ADD NEW <span>PLAYER</span></h1>
        <p>Ajoutez un nouveau talent à votre équipe.</p>
      </div>

      <div className="fifa-form-card">

        <div className="fifa-form-heading">
          <span className="fifa-label">NOUVEAU JOUEUR</span>
          <h2>Informations du joueur</h2>
          <p>Remplissez les informations pour enregistrer le joueur.</p>
        </div>

        <form onSubmit={handleSubmit} className="fifa-player-form">

          <div className="fifa-form-group">
            <label>Nom complet</label>
            <input
              type="text"
              placeholder="Nom du joueur"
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
                min="1"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
              />
            </div>

            <div className="fifa-form-group">
              <label>Numéro</label>
              <input
                type="number"
                min="1"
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
              placeholder="Pays d'origine"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
            />
          </div>

          <div className="fifa-form-group">
            <label>Photo du joueur (URL)</label>
            <input
              type="text"
              placeholder="https://example.com/player.jpg"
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
              + Ajouter le joueur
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

export default AddPlayerPage;
