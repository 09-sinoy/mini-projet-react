import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

function Profil() {
  const { utilisateur, modifierUtilisateur } = useContext(AuthContext);
  const [edition, setEdition] = useState(false);
  const [formulaire, setFormulaire] = useState({ ...utilisateur });
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setFormulaire({
      ...formulaire,
      [event.target.name]: event.target.value,
    });
  };

  const enregistrer = (event) => {
    event.preventDefault();
    modifierUtilisateur(formulaire);
    setEdition(false);
    setMessage("Les informations du profil ont été mises à jour.");
  };

  const annuler = () => {
    setFormulaire({ ...utilisateur });
    setEdition(false);
    setMessage("");
  };

  return (
    <section className="page-content">
      {message && <div className="alert alert-success">{message}</div>}
      <div className="profile-layout">
        <section className="panel profile-card">
          <div className="avatar-large">{utilisateur.nom.charAt(0)}</div>
          <h2>{utilisateur.nom}</h2>
          <p className="muted-text">{utilisateur.email}</p>
          <span className="role-badge">{utilisateur.role}</span>
          <button
            className="button button-primary"
            onClick={() => {
              setFormulaire({ ...utilisateur });
              setEdition(true);
              setMessage("");
            }}
          >
            ✏️ Modifier le profil
          </button>
        </section>

        <section className="panel profile-form-panel">
          <div className="panel-heading">
            <div>
              <h3>Informations personnelles</h3>
              <p>Les informations de votre compte administrateur</p>
            </div>
            <span className="form-status">{edition ? "MODIFICATION" : "LECTURE"}</span>
          </div>

          <form onSubmit={enregistrer}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="nom">Nom</label>
                <input id="nom" name="nom" value={formulaire.nom} onChange={handleChange} disabled={!edition} required />
              </div>
              <div className="form-field">
                <label htmlFor="prenom">Prénom</label>
                <input id="prenom" name="prenom" value={formulaire.prenom} onChange={handleChange} disabled={!edition} required />
              </div>
              <div className="form-field">
                <label htmlFor="profil-email">Email</label>
                <input id="profil-email" type="email" name="email" value={formulaire.email} onChange={handleChange} disabled={!edition} required />
              </div>
              <div className="form-field">
                <label htmlFor="role">Rôle</label>
                <input id="role" name="role" value={formulaire.role} onChange={handleChange} disabled={!edition} required />
              </div>
              <div className="form-field">
                <label htmlFor="etablissement">Établissement</label>
                <input id="etablissement" name="etablissement" value={formulaire.etablissement} onChange={handleChange} disabled={!edition} required />
              </div>
              <div className="form-field">
                <label htmlFor="departement">Département</label>
                <input id="departement" name="departement" value={formulaire.departement} onChange={handleChange} disabled={!edition} required />
              </div>
            </div>

            {edition && (
              <div className="form-actions">
                <button className="button button-success" type="submit">Enregistrer</button>
                <button className="button button-light" type="button" onClick={annuler}>Annuler</button>
              </div>
            )}
          </form>
        </section>
      </div>
    </section>
  );
}

export default Profil;
