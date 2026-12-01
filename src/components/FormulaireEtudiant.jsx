import { useState } from "react";

const formulaireVide = {
  nom: "",
  prenom: "",
  age: "",
  filiere: "",
  email: "",
};

function FormulaireEtudiant({
  ajouterEtudiant,
  modifierEtudiant,
  etudiantAModifier,
  annulerModification
}) {
  const [formulaire, setFormulaire] = useState(
    etudiantAModifier
      ? {
          ...etudiantAModifier,
          age: String(etudiantAModifier.age),
          email: etudiantAModifier.email || ""
        }
      : { ...formulaireVide }
  );
  const [erreur, setErreur] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setFormulaire({
      ...formulaire,
      [event.target.name]: event.target.value,
    });
    setErreur("");
    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formulaire.nom.trim() || !formulaire.prenom.trim() || !formulaire.age || !formulaire.filiere) {
      setErreur("Veuillez remplir le nom, le prénom, l'âge et la filière.");
      return;
    }

    if (Number(formulaire.age) <= 0) {
      setErreur("L'âge doit être supérieur à 0.");
      return;
    }

    // Si un étudiant est sélectionné, on le modifie
    if (etudiantAModifier) {

      const etudiantModifie = {
        id: etudiantAModifier.id,
        nom: formulaire.nom.trim(),
        prenom: formulaire.prenom.trim(),
        age: Number(formulaire.age),
        filiere: formulaire.filiere,
        email: formulaire.email.trim()
      };

      modifierEtudiant(etudiantModifie);

      annulerModification();

      return;
    }

    const nouvelEtudiant = {
      id: Date.now(),
      nom: formulaire.nom.trim(),
      prenom: formulaire.prenom.trim(),
      age: Number(formulaire.age),
      filiere: formulaire.filiere,
      email: formulaire.email.trim(),
    };

    ajouterEtudiant(nouvelEtudiant);
    setFormulaire({ ...formulaireVide });
    setErreur("");
    setMessage("Étudiant ajouté avec succès !");
  };

  

  const reinitialiser = () => {
    setFormulaire({ ...formulaireVide });
    setErreur("");
    setMessage("");
  };

  return (
    <section className="page-content form-page-content">
      <div className="form-intro">
        <div className="form-intro-icon">＋</div>
        <div>
          <h2>
            {etudiantAModifier
              ? "Modifier un étudiant"
              : "Ajouter un étudiant"}
          </h2>
          <p>Remplissez les champs ci-dessous pour ajouter un étudiant à la liste.</p>
        </div>
      </div>

      <section className="panel add-student-panel">
        {message && <div className="alert alert-success">✓ {message}</div>}
        {erreur && <div className="alert alert-error">{erreur}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-section-title">Informations de l'étudiant</div>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="nouveau-nom">Nom <span>*</span></label>
              <input id="nouveau-nom" name="nom" placeholder="Ex : Alami" value={formulaire.nom} onChange={handleChange} required />
            </div>
            <div className="form-field">
              <label htmlFor="nouveau-prenom">Prénom <span>*</span></label>
              <input id="nouveau-prenom" name="prenom" placeholder="Ex : Ahmed" value={formulaire.prenom} onChange={handleChange} required />
            </div>
            <div className="form-field">
              <label htmlFor="nouveau-age">Âge <span>*</span></label>
              <input id="nouveau-age" type="number" min="1" name="age" placeholder="Ex : 20" value={formulaire.age} onChange={handleChange} required />
            </div>
            <div className="form-field">
              <label htmlFor="nouvelle-filiere">Filière <span>*</span></label>
              <select id="nouvelle-filiere" name="filiere" value={formulaire.filiere} onChange={handleChange} required>
                <option value="">Sélectionner une filière</option>
                <option value="DAI">DAI</option>
                <option value="DS">DS</option>
              </select>
            </div>
            <div className="form-field form-field-full">
              <label htmlFor="nouveau-email">Email</label>
              <input id="nouveau-email" type="email" name="email" placeholder="etudiant@exemple.ma" value={formulaire.email} onChange={handleChange} />
            </div>
          </div>

          <p className="required-note">Les champs marqués d'un * sont obligatoires.</p>
          <div className="form-actions">
            <button className="button button-success" type="submit">
              {etudiantAModifier
                ? "Enregistrer les modifications"
                : "+ Ajouter l'étudiant"}
            </button>
            <button
              className="button button-light"
              type="button"
              onClick={
                etudiantAModifier
                  ? annulerModification
                  : reinitialiser
              }
            >
              {etudiantAModifier ? "Annuler" : "Réinitialiser"}
            </button>
          </div>
        </form>
      </section>
    </section>
  );
}

export default FormulaireEtudiant;
