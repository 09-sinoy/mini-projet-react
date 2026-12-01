import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Profil from "./Profil";
import ListeEtudiants from "./ListeEtudiants";
import FormulaireEtudiant from "./FormulaireEtudiant";
import Statistiques from "./Statistiques";

const menu = [
  { id: "accueil", icon: "🏠", label: "Dashboard" },
  { id: "profil", icon: "👤", label: "Profil" },
  { id: "consultation", icon: "📅", label: "Consultation" },
  { id: "nouveau", icon: "➕", label: "Nouvel étudiant" },
  { id: "stats", icon: "📊", label: "Statistiques" },
];

function Dashboard({ etudiants, ajouterEtudiant, supprimerEtudiant, modifierEtudiant }) {
  const { utilisateur, logout } = useContext(AuthContext);
  const [page, setPage] = useState("accueil");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  // Ouvrir le formulaire pour ajouter
  const ouvrirFormulaireAjout = () => {
    setEtudiantAModifier(null);
    setPage("nouveau");
  };

  // Ouvrir le formulaire pour modifier
  const ouvrirModificationEtudiant = (etudiant) => {
    setEtudiantAModifier(etudiant);
    setPage("nouveau");
  };

  // Retourner à la consultation après modification
  const terminerModification = () => {
    setEtudiantAModifier(null);
    setPage("consultation");
  };

  const nombreDAI = etudiants.filter((etudiant) => etudiant.filiere === "DAI").length;
  const nombreDS = etudiants.filter((etudiant) => etudiant.filiere === "DS").length;
  const ageMoyen = etudiants.length > 0
    ? etudiants.reduce((total, etudiant) => total + Number(etudiant.age), 0) / etudiants.length
    : 0;

  const titres = {
    accueil: "Tableau de bord",
    profil: "Mon profil",
    consultation: "Liste des étudiants",
    nouveau: "Ajouter un étudiant",
    stats: "Statistiques",
  };

  const afficherContenu = () => {
    if (page === "profil") {
      return <Profil />;
    }

    if (page === "consultation") {
      return (
        <ListeEtudiants
          etudiants={etudiants}
          supprimerEtudiant={supprimerEtudiant}
          allerAuFormulaire={ouvrirFormulaireAjout}
          onModifierEtudiant={ouvrirModificationEtudiant}
        />
      );
    }

    if (page === "nouveau") {
      return (
        <FormulaireEtudiant
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          ajouterEtudiant={ajouterEtudiant}
          modifierEtudiant={modifierEtudiant}
          etudiantAModifier={etudiantAModifier}
          annulerModification={terminerModification}
        />
      );
    }

    if (page === "stats") {
      return <Statistiques etudiants={etudiants} />;
    }

    return (
      <section className="page-content">
        <div className="welcome-banner">
          <div>
            <p className="welcome-label">VOTRE ESPACE DE GESTION</p>
            <h2>Bonjour, {utilisateur.prenom} 👋</h2>
            <p>Voici un résumé des étudiants enregistrés dans votre application.</p>
          </div>
          <div className="welcome-actions">
            <button className="button button-white" onClick={() => setPage("nouveau")}>
              ➕ Nouvel étudiant
            </button>
            <button className="button button-outline-light" onClick={() => setPage("consultation")}>
              Consulter
            </button>
          </div>
        </div>

        <div className="summary-grid">
          <div className="summary-card">
            <div className="summary-icon icon-blue">👤</div>
            <div><span>Total étudiants</span><strong>{etudiants.length}</strong></div>
          </div>
          <div className="summary-card">
            <div className="summary-icon icon-green">👨‍💻</div>
            <div><span>Filière DAI</span><strong>{nombreDAI}</strong></div>
          </div>
          <div className="summary-card">
            <div className="summary-icon icon-purple">🤖</div>
            <div><span>Filière DS</span><strong>{nombreDS}</strong></div>
          </div>
          <div className="summary-card">
            <div className="summary-icon icon-orange">🎂</div>
            <div><span>Âge moyen</span><strong>{ageMoyen.toFixed(1)} <small>ans</small></strong></div>
          </div>
        </div>

        <section className="panel recent-panel">
          <div className="panel-heading">
            <div>
              <h3>Derniers étudiants ajoutés</h3>
              <p>Les quatre étudiants les plus récents de la liste</p>
            </div>
            <button className="text-button" onClick={() => setPage("consultation")}>
              Voir la liste ➡️
            </button>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Étudiant</th><th>Âge</th><th>Filière</th><th>Email</th></tr>
              </thead>
              <tbody>
                {etudiants.slice(-4).reverse().map((etudiant) => (
                  <tr key={etudiant.id}>
                    <td className="student-name">{etudiant.prenom} {etudiant.nom}</td>
                    <td>{etudiant.age} ans</td>
                    <td><span className={`branch-badge ${etudiant.filiere === "DAI" ? "branch-dai" : "branch-ds"}`}>{etudiant.filiere}</span></td>
                    <td>{etudiant.email || "—"}</td>
                  </tr>
                ))}
                {etudiants.length === 0 && (
                  <tr><td colSpan="4" className="empty-cell">Aucun étudiant enregistré.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </section>
    );
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand sidebar-brand">
          <div className="brand-logo">🎓</div>
          <div><strong>GestÉtud</strong><span>EST Laâyoune</span></div>
        </div>

        <p className="menu-caption">MENU PRINCIPAL</p>
        <nav className="side-menu">
          {menu.map((item) => (
            <button
              key={item.id}
              className={`menu-link ${page === item.id ? "active" : ""}`}
              onClick={() => setPage(item.id)}
            >
              <span className="menu-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="logout-button" onClick={logout}>
            <span>🚪</span> Déconnexion
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <p className="topbar-overline">GESTION DES ÉTUDIANTS</p>
            <h1>{titres[page]}</h1>
          </div>
          <button className="user-chip" onClick={() => setPage("profil")}>
            <span className="avatar-small">{utilisateur.nom.charAt(0)}</span>
            <span className="user-chip-name">{utilisateur.prenom}</span>
          </button>
        </header>

        {afficherContenu()}
      </main>
    </div>
  );
}

export default Dashboard;
