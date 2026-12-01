function Statistiques({ etudiants }) {
  const total = etudiants.length;
  const ages = etudiants.map((etudiant) => Number(etudiant.age));

  const ageMoyen = total > 0
    ? etudiants.reduce((somme, etudiant) => somme + Number(etudiant.age), 0) / total
    : 0;
  const ageMinimum = total > 0 ? Math.min(...ages) : 0;
  const ageMaximum = total > 0 ? Math.max(...ages) : 0;

  const nombreDAI = etudiants.filter((etudiant) => etudiant.filiere === "DAI").length;
  const nombreDS = etudiants.filter((etudiant) => etudiant.filiere === "DS").length;
  const pourcentageDAI = total > 0 ? Math.round((nombreDAI / total) * 100) : 0;
  const pourcentageDS = total > 0 ? Math.round((nombreDS / total) * 100) : 0;

  // On récupère les âges différents, puis on compte les étudiants de chaque âge.
  const agesDifferents = ages
    .filter((age, index) => ages.indexOf(age) === index)
    .sort((a, b) => a - b);

  const repartitionAge = agesDifferents.map((age) => ({
    age: age,
    nombre: ages.filter((unAge) => unAge === age).length,
  }));

  const nombreMaximum = repartitionAge.length > 0
    ? Math.max(...repartitionAge.map((element) => element.nombre))
    : 1;

  return (
    <section className="page-content">
      <div className="stats-cards">
        <div className="stat-card"><span className="stat-icon icon-blue">👥</span><div><span>Total étudiants</span><strong>{total}</strong></div></div>
        <div className="stat-card"><span className="stat-icon icon-orange">🎂</span><div><span>Âge moyen</span><strong>{ageMoyen.toFixed(1)} <small>ans</small></strong></div></div>
        <div className="stat-card"><span className="stat-icon icon-green">⬆️</span><div><span>Âge maximum</span><strong>{ageMaximum} <small>ans</small></strong></div></div>
        <div className="stat-card"><span className="stat-icon icon-purple">⬇️</span><div><span>Âge minimum</span><strong>{ageMinimum} <small>ans</small></strong></div></div>
      </div>

      <div className="stats-grid">
        <section className="panel chart-panel">
          <div className="panel-heading">
            <div><h3>Répartition par filière</h3><p>Pourcentage des étudiants inscrits</p></div>
          </div>
          <div className="branch-stat">
            <div className="branch-stat-top"><strong>DAI</strong><span>{nombreDAI} étudiant(s) · {pourcentageDAI}%</span></div>
            <div className="progress-track"><div className="progress-fill progress-blue" style={{ width: pourcentageDAI + "%" }}></div></div>
          </div>
          <div className="branch-stat">
            <div className="branch-stat-top"><strong>DS</strong><span>{nombreDS} étudiant(s) · {pourcentageDS}%</span></div>
            <div className="progress-track"><div className="progress-fill progress-purple" style={{ width: pourcentageDS + "%" }}></div></div>
          </div>
          <div className="stats-total-note">Total : {total} étudiant(s)</div>
        </section>

        <section className="panel chart-panel">
          <div className="panel-heading">
            <div><h3>Nombre d'étudiants par filière</h3><p>Effectif pour chaque filière</p></div>
          </div>
          <div className="branch-stat">
            <div className="branch-stat-top"><strong>DAI</strong><span>{nombreDAI}</span></div>
            <div className="progress-track progress-track-tall"><div className="progress-fill progress-blue" style={{ width: (total ? nombreDAI / total * 100 : 0) + "%" }}></div></div>
          </div>
          <div className="branch-stat">
            <div className="branch-stat-top"><strong>DS</strong><span>{nombreDS}</span></div>
            <div className="progress-track progress-track-tall"><div className="progress-fill progress-purple" style={{ width: (total ? nombreDS / total * 100 : 0) + "%" }}></div></div>
          </div>
        </section>

        <section className="panel chart-panel age-chart-panel">
          <div className="panel-heading">
            <div><h3>Répartition par âge</h3><p>Nombre d'étudiants pour chaque âge</p></div>
          </div>
          {repartitionAge.length === 0 ? (
            <p className="empty-chart">Aucune donnée à afficher.</p>
          ) : (
            <div className="age-chart">
              {repartitionAge.map((element) => (
                <div className="age-column" key={element.age}>
                  <strong>{element.nombre}</strong>
                  <div className="age-bar-area">
                    <div className="age-bar" style={{ height: (element.nombre / nombreMaximum * 100) + "%" }}></div>
                  </div>
                  <span>{element.age} ans</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </section>
  );
}

export default Statistiques;
