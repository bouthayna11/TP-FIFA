import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../redux/actions/authActions";

function Login() {

  const users = useSelector(state => state.auth.users);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const found = users.find(user =>
      user.username === username &&
      user.password === password
    );

    if (found) {
      setError("");
      dispatch(login(found));
      navigate("/");
    } else {
      setError("Login ou mot de passe n'est pas valide");
    }
  };

  return (
    <div className="container">

      <h2>Connexion</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>

        <div>
          <label>Nom utilisateur</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Mot de passe</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Se connecter</button>

      </form>

      <p>
        <Link to="/register">
          Si vous n'êtes pas inscrit, inscrivez-vous maintenant !
        </Link>
      </p>

    </div>
  );
}

export default Login;
