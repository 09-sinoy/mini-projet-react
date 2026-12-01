import { useContext, useState } from "react";
import { AuthContext } from "./context/AuthContext";
import { etudiantsInitiaux } from "./data/etudiants";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const { utilisateur } = useContext(AuthContext);
  const [etudiants, setEtudiants] = useState(etudiantsInitiaux);

  // Ajoute un étudiant sans modifier directement le tableau existant.
  const ajouterEtudiant = (nouvelEtudiant) => {
    setEtudiants([...etudiants, nouvelEtudiant]);
  };

  // Supprime l'étudiant qui possède cet identifiant.
  const supprimerEtudiant = (id) => {
    setEtudiants(etudiants.filter((etudiant) => etudiant.id !== id));
  };

  // Modifier les informations d'un étudiant
  const modifierEtudiant = (etudiantModifie) => {
    setEtudiants(
      etudiants.map((etudiant) =>
        etudiant.id === etudiantModifie.id
          ? etudiantModifie
          : etudiant
      )
    );
  };

  if (utilisateur === null) {
    return <Login />;
  }

  return (
    <Dashboard
      etudiants={etudiants}
      ajouterEtudiant={ajouterEtudiant}
      supprimerEtudiant={supprimerEtudiant}
      modifierEtudiant={modifierEtudiant}
    />
  );
}
 
export default App;
