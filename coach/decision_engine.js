function harleyCoach(s) {

  // 1. Supervivencia
  if (s.hp <= 25) {
    return {
      order: "Harley, retírate. Tienes poca vida.",
      priority: 1
    };
  }

  // 2. Objetivos
  if (s.lord && s.teamReady) {
    return {
      order: "Agrúpate con tu equipo. Prioriza al Lord.",
      priority: 2
    };
  }

  if (s.turtle && s.teamReady) {
    return {
      order: "Prepara la Tortuga. Reúnete con tu equipo.",
      priority: 2
    };
  }

  // 3. Contrajungla
  if (
    s.enemyJunglerFar &&
    s.enemyBuffAvailable &&
    s.lanesAdvantage &&
    s.hp > 50
  ) {
    return {
      order: "Harley, invade la jungla enemiga. Es una buena oportunidad.",
      priority: 3
    };
  }

  // 4. Emboscadas
  if (s.enemyIsolated && s.teamReady && s.hp > 50) {
    return {
      order: "Hay un enemigo aislado. Busca una emboscada.",
      priority: 4
    };
  }

  // 5. Farmeo
  return {
    order: "No hay una oportunidad segura. Sigue farmeando.",
    priority: 5
  };
}
