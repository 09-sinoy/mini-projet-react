import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const connexionReussie = login(email, motDePasse);

    if (connexionReussie) {
      setErreur("");
    } else {
      setErreur("Adresse email ou mot de passe incorrect.");
    }
  };

  return (
    <main className="login-page">
      <section className="login-intro">
        <div className="brand brand-light">
          <img
              src="/logo-ibn-zohr.jpg"
              alt="Université Ibn Zohr"
              className="university-logo"
          />
        </div>

        <div className="login-intro-content">
          <h1>Application de gestion des étudiants</h1>
          <p>
            Consultez les étudiants, gérez les inscriptions et visualisez les
            statistiques depuis un seul espace.
          </p>
          <div className="login-tags">
            <span>React.js</span>
            <span>Authentification</span>
            <span>Statistiques</span>
          </div>
        </div>
      </section>

      <section className="login-form-side">
        <form className="login-card" onSubmit={handleSubmit}>
          <h2>Bienvenue 👋</h2>
          <p className="muted-text">Connectez-vous pour accéder au tableau de bord.</p>

          {erreur && <div className="alert alert-error">{erreur}</div>}

          <label htmlFor="email">Adresse email</label>
          <input
            id="email"
            type="email"
            placeholder="admin@est.ma"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="motDePasse">Mot de passe</label>
          <input
            id="motDePasse"
            type="password"
            placeholder="Saisir votre mot de passe"
            value={motDePasse}
            onChange={(event) => setMotDePasse(event.target.value)}
            required
          />

          <button className="button button-primary button-full" type="submit">
            Se connecter <span>→</span>
          </button>

          <div className="test-account">
            <strong>Compte de démonstration</strong>
            <span>Email : admin@est.ma</span>
            <span>Mot de passe : admin123</span>
          </div>
        </form>
      </section>
    </main>
  );
}

export default Login;
