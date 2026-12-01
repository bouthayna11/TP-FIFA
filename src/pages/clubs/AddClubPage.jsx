import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { addClub } from "../../redux/actions/clubActions";

function AddClubPage() {

  const leagues = useSelector(state => state.leagues.leagues);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [abbreviation, setAbbreviation] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [logo, setLogo] = useState("");
  const [leagueId, setLeagueId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newClub = {
      id: Date.now(),
      name: name,
      abbreviation: abbreviation,
      country: country,
      city: city,
      logo: logo,
      leagueId: Number(leagueId)
    };

    dispatch(addClub(newClub));

    navigate("/clubs");
  };

  return (
    <div className="container">

      <h2>Ajouter un club</h2>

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
          <label>Abréviation</label>
          <input
            type="text"
            value={abbreviation}
            onChange={(e) => setAbbreviation(e.target.value)}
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
          <label>Ville</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Logo (URL)</label>
          <input
            type="text"
            value={logo}
            onChange={(e) => setLogo(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Championnat</label>
          <select
            value={leagueId}
            onChange={(e) => setLeagueId(e.target.value)}
            required
          >
            <option value="">-- Choisir un championnat --</option>

            {leagues.map(league => (
              <option key={league.id} value={league.id}>
                {league.name}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Ajouter
        </button>

        <Link to="/clubs" className="btn btn-secondary">
          Retour aux clubs
        </Link>

      </form>

    </div>
  );
}

export default AddClubPage;
