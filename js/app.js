/**
 * Controlador global de interacciones y simulación de IA
 * Aplica principios HCI: Visibilidad del estado del sistema y Control del usuario.
 */
document.addEventListener("DOMContentLoaded", () => {
  const actionStatus = document.querySelector("#action-status");
  const aiOutput = document.querySelector("#ai-suggestion");
  const aiStatus = document.querySelector("#ai-status");

  const aiAlternatives = [
    "Alternativa A: Basada en tus criterios recientes (puedes modificar los filtros).",
    "Alternativa B: Opción optimizada por compatibilidad y tiempo estimado.",
    "Alternativa C: Sugerencia exploratoria con menor riesgo y mayor flexibilidad."
  ];
  let altIndex = 0;

  // Delegación de eventos para botones de funcionalidades y controles de IA
  document.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;

    // 1. Feedback para acciones generales
    if (btn.dataset.action === "demo-action" && actionStatus) {
      actionStatus.textContent = btn.dataset.msg ?? "Acción completada.";
      actionStatus.className = "status-message is-success";
    }

    // 2. Controles de Human-AI Interaction
    if (btn.dataset.ai && aiStatus && aiOutput) {
      const action = btn.dataset.ai;

      if (action === "accept") {
        aiStatus.textContent = "Sugerencia aceptada y aplicada. Puedes revertirla en cualquier momento.";
        aiStatus.className = "status-message is-success";
      } else if (action === "regenerate") {
        aiOutput.textContent = aiAlternatives[altIndex];
        altIndex = (altIndex + 1) % aiAlternatives.length;
        aiStatus.textContent = "Se generó una nueva alternativa para tu revisión.";
        aiStatus.className = "status-message is-success";
      } else if (action === "dismiss") {
        aiOutput.textContent = "Sugerencia descartada. Modo de selección manual activo.";
        aiStatus.textContent = "Has tomado el control manual de esta tarea.";
        aiStatus.className = "status-message";
      }
    }
  });
});