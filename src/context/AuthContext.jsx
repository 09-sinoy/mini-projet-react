import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(null);

  // Les identifiants sont ceux qui sont indiqués dans le sujet.
  const login = (email, motDePasse) => {
    if (email === "admin@est.ma" && motDePasse === "admin123") {
      setUtilisateur({
        nom: "Administrateur",
        prenom: "Admin",
        email: email,
        role: "Administrateur",
        etablissement: "EST Laâyoune",
        departement: "Informatique",
      });
      return true;
    }

    return false;
  };

  const logout = () => {
    setUtilisateur(null);
  };

  const modifierUtilisateur = (infos) => {
    setUtilisateur(infos);
  };

  return (
    <AuthContext.Provider
      value={{ utilisateur, login, logout, modifierUtilisateur }}
    >
      {children}
    </AuthContext.Provider>
  );
}
