import { useState } from "react";

function ListeEtudiants({
  etudiants,
  supprimerEtudiant,
  allerAuFormulaire,
  onModifierEtudiant
}) {
  const [recherche, setRecherche] = useState("");
  const [filiereChoisie, setFiliereChoisie] = useState("Toutes");

  const etudiantsFiltres = etudiants.filter((etudiant) => {
    const nomComplet = (etudiant.nom + " " + etudiant.prenom).toLowerCase();
    const correspondRecherche = nomComplet.includes(recherche.toLowerCase());
    const correspondFiliere = filiereChoisie === "Toutes" || etudiant.filiere === filiereChoisie;

    return correspondRecherche && correspondFiliere;
  });

  return (
    <section className="page-content">
      <div className="panel list-panel">
        <div className="list-toolbar">
          <div className="search-box">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Rechercher par nom ou prénom..."
              value={recherche}
              onChange={(event) => setRecherche(event.target.value)}
            />
          </div>
          <select value={filiereChoisie} onChange={(event) => setFiliereChoisie(event.target.value)}>
            <option value="Toutes">Toutes les filières</option>
            <option value="DAI">DAI</option>
            <option value="DS">DS</option>
          </select>
          <button className="button button-primary" onClick={allerAuFormulaire}>➕ Nouvel étudiant</button>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>ID</th><th>Nom</th><th>Prénom</th><th>Âge</th><th>Filière</th><th>Email</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {etudiantsFiltres.map((etudiant) => (
                <tr key={etudiant.id}>
                  <td>#{etudiant.id}</td>
                  <td>{etudiant.nom}</td>
                  <td className="student-name">{etudiant.prenom}</td>
                  <td>{etudiant.age} ans</td>
                  <td><span className={`branch-badge ${etudiant.filiere === "DAI" ? "branch-dai" : "branch-ds"}`}>{etudiant.filiere}</span></td>
                  <td>{etudiant.email || "—"}</td>
                  <td>
                    <div className="action-buttons">

                      <button
                        className="edit-button"
                        type="button"
                        onClick={() => onModifierEtudiant(etudiant)}
                      >
                        Modifier
                      </button>

                      <button
                        className="delete-button"
                        type="button"
                        onClick={() => supprimerEtudiant(etudiant.id)}
                      >
                        Supprimer
                      </button>

                    </div>
                  </td>
                </tr>
              ))}
              {etudiantsFiltres.length === 0 && (
                <tr><td colSpan="7" className="empty-cell">Aucun étudiant ne correspond à votre recherche.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="table-bottom">
          <span>Affichage de {etudiantsFiltres.length} étudiant(s) sur {etudiants.length}</span>
          <span>Recherche et filtre en temps réel</span>
        </div>
      </div>
    </section>
  );
}

export default ListeEtudiants;
