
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
    <div className="container">

      <h2>Ajouter un joueur</h2>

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
            min="1"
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
            min="1"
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
          Ajouter
        </button>

        <Link to="/players" className="btn btn-secondary">
          Retour aux joueurs
        </Link>

      </form>

    </div>
  );
}

export default AddPlayerPage;
