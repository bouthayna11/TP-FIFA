
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { addLeague } from "../../redux/actions/leagueActions";

function AddLeaguePage() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [season, setSeason] = useState("");
  const [year, setYear] = useState(2026);
  const [status, setStatus] = useState("active");
  const [logo, setLogo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newLeague = {
      id: Date.now(),
      name: name,
      country: country,
      season: season,
      year: Number(year),
      status: status,
      logo: logo,
      statistics: {
        matchs: 0,
        clubs: 0
      }
    };

    dispatch(addLeague(newLeague));
    navigate("/leagues");
  };

  return (
    <div className="container">

      <h2>Ajouter un championnat</h2>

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
          <label>Pays</label>
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Saison</label>
          <input
            type="text"
            value={season}
            onChange={(e) => setSeason(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Année</label>
          <input
            type="number"
            min="1900"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Statut</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="active">Actif</option>
            <option value="suspendu">Suspendu</option>
          </select>
        </div>

        <div className="form-group">
          <label>Logo (URL)</label>
          <input
            type="text"
            value={logo}
            onChange={(e) => setLogo(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Ajouter
        </button>

        <Link to="/leagues" className="btn btn-secondary">
          Retour aux championnats
        </Link>

      </form>

    </div>
  );
}

export default AddLeaguePage;
