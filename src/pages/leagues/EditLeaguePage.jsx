
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { updateLeague } from "../../redux/actions/leagueActions";

function EditLeaguePage() {

  const { id } = useParams();

  const league = useSelector(state =>
    state.leagues.leagues.find(l => l.id == id)
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState(league?.name || "");
  const [country, setCountry] = useState(league?.country || "");
  const [season, setSeason] = useState(league?.season || "");
  const [year, setYear] = useState(league?.year || 2026);
  const [status, setStatus] = useState(league?.status || "active");
  const [logo, setLogo] = useState(league?.logo || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedLeague = {
      ...league,
      name: name,
      country: country,
      season: season,
      year: Number(year),
      status: status,
      logo: logo
    };

    dispatch(updateLeague(updatedLeague));
    navigate("/leagues");
  };

  if (!league) {
    return (
      <div className="container">
        <p>Championnat introuvable.</p>
        <Link to="/leagues" className="btn btn-secondary">
          Retour aux championnats
        </Link>
      </div>
    );
  }

  return (
    <div className="container">

      <h2>Modifier un championnat</h2>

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
          Modifier
        </button>

        <Link to="/leagues" className="btn btn-secondary">
          Retour aux championnats
        </Link>

      </form>

    </div>
  );
}

export default EditLeaguePage;
