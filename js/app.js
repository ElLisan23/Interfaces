/**
 * Ruta Fácil — Controlador Global de Interacciones, Accesibilidad y Human-AI Interaction
 * Implementa principios HCI: Visibilidad del estado del sistema, Control y libertad del usuario,
 * Prevención de errores y Diseño Inclusivo Multimodal.
 */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page ?? "seg1";

  /* ========================================================================
     1. MÓDULO GLOBAL DE INTERACCIÓN HUMANO-IA (TRANSPARENCIA Y CONTROL)
     ======================================================================== */
  const aiOutput = document.querySelector("#ai-suggestion");
  const aiStatus = document.querySelector("#ai-status");

  const aiSuggestionsBySegment = {
    "1": [
      "Paradero sugerido: Paradero Javier Prado Este (Andén B). Te ahorra 7 minutos de caminata y evita el desvío por obras en Av. Arenales.",
      "Paradero alternativo IA: Estación Canaval y Moreyra (Puerta Norte). Mayor frecuencia de buses cada 2 minutos y menor ocupación.",
      "Paradero económico IA: Paradero Dos de Mayo. Permite tarifa plana integrada de S/ 2.50 sin recargo por transbordo."
    ],
    "2": [
      "Clasificación IA — Nivel A (Óptima): Estación Central presenta 35% menos congestión que el paradero superficial y garantiza asiento en Expreso 5.",
      "Clasificación IA — Nivel A+ (Rapidez): Estación Canaval y Moreyra reduce en 6 minutos el tiempo de espera en hora punta.",
      "Clasificación IA — Nivel B (Económica): Paradero Angamos habilita transbordo gratuito con alimentadores zonales."
    ]
  };

  let aiIndex = 1;

  document.addEventListener("click", (event) => {
    const aiBtn = event.target.closest("[data-ai]");
    if (!aiBtn || !aiStatus || !aiOutput) return;

    const action = aiBtn.dataset.ai;
    const segKey = aiOutput.dataset.segment ?? "1";
    const list = aiSuggestionsBySegment[segKey] ?? aiSuggestionsBySegment["1"];

    if (action === "accept") {
      aiStatus.textContent = "✓ Recomendación de IA aceptada y aplicada a tu plan de viaje.";
      aiStatus.className = "status-message is-success";
    } else if (action === "regenerate") {
      aiOutput.innerHTML = `<strong>Nueva opción IA:</strong> ${list[aiIndex % list.length]}`;
      aiIndex += 1;
      aiStatus.textContent = "↻ Se generó una alternativa distinta para tu evaluación.";
      aiStatus.className = "status-message is-success";
    } else if (action === "dismiss") {
      aiOutput.innerHTML = "<strong>Sugerencia descartada:</strong> Has tomado el control manual de la selección.";
      aiStatus.textContent = "Control manual activo. Puedes elegir cualquier opción libremente.";
      aiStatus.className = "status-message";
    }
  });

  /* ========================================================================
     2. LÓGICA ESPECÍFICA SEGMENTO 1: FILTROS, SELECCIÓN DE RUTA Y PAGO
     ======================================================================== */
  if (page === "seg1") {
    const formFiltros1 = document.querySelector("#form-filtros-seg1");
    const destinoInput = document.querySelector("#seg1-destino");
    const actionStatus = document.querySelector("#action-status");
    const paymentBadge = document.querySelector("#payment-badge");
    const paymentSummary = document.querySelector("#payment-route-summary");
    const btnPay = document.querySelector("#btn-confirm-payment");
    const btnCancelPay = document.querySelector("#btn-cancel-payment");

    let selectedRoute = {
      name: "Corredor Azul 301 + Alimentador A12",
      cost: "3.20"
    };

    formFiltros1?.addEventListener("submit", (e) => {
      e.preventDefault();
      const destino = destinoInput?.value.trim() || "Destino seleccionado";
      const tiempoMax = document.querySelector("#seg1-tiempo")?.value ?? "30";
      const dineroMax = document.querySelector("#seg1-dinero")?.value ?? "4.00";

      document.querySelectorAll(".dynamic-dest").forEach((el) => {
        el.textContent = destino;
      });

      if (actionStatus) {
        actionStatus.textContent = `✓ Rutas actualizadas hacia "${destino}" (máx. ${tiempoMax} min · hasta S/ ${dineroMax}).`;
        actionStatus.className = "status-message is-success";
      }
    });

    document.querySelectorAll("[data-select-route]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".route-card");
        if (!card) return;

        document.querySelectorAll(".route-card").forEach((c) => {
          c.classList.remove("is-selected");
          const b = c.querySelector("[data-select-route]");
          if (b) {
            b.textContent = "Elegir esta ruta";
            b.className = "btn btn-secondary";
          }
        });

        card.classList.add("is-selected");
        btn.textContent = "Ruta elegida";
        btn.className = "btn btn-accent";

        selectedRoute = {
          name: card.dataset.routeName ?? "Ruta seleccionada",
          cost: card.dataset.routeCost ?? "3.20"
        };

        if (paymentSummary) {
          paymentSummary.innerHTML = `<strong>Ruta seleccionada:</strong> ${selectedRoute.name} · <strong>Total a pagar:</strong> S/ ${selectedRoute.cost}`;
        }
        if (actionStatus) {
          actionStatus.textContent = `✓ Seleccionaste: ${selectedRoute.name}.`;
          actionStatus.className = "status-message is-success";
        }
      });
    });

    btnPay?.addEventListener("click", () => {
      if (paymentBadge) {
        paymentBadge.textContent = "✓ Pago confirmado · Boleto QR activo";
        paymentBadge.className = "payment-status is-paid";
      }
      btnPay.hidden = true;
      if (btnCancelPay) btnCancelPay.hidden = false;
    });

    btnCancelPay?.addEventListener("click", () => {
      if (paymentBadge) {
        paymentBadge.textContent = "⚠ Todavía no se efectuó el pago";
        paymentBadge.className = "payment-status is-pending";
      }
      if (btnPay) btnPay.hidden = false;
      btnCancelPay.hidden = true;
    });
  }

  /* ========================================================================
     3. LÓGICA ESPECÍFICA SEGMENTO 2: ESTACIONES, AVISOS, IA Y GRUPOS
     ======================================================================== */
  if (page === "seg2") {
    const stationsData = [
      {
        key: "central",
        title: "Estación Central (Subterránea)",
        tiempo: "3 min",
        dinero: "S/ 3.20",
        linea: "Expreso 5 / Corredor 301",
        beneficios: [
          "Conexión directa entre Troncal, Corredores y Ciclovía subterránea.",
          "Techado completo, iluminación LED y recarga digital sin filas."
        ],
        restricciones: [
          "Solo ingreso con tarjeta integrada o QR validado (no efectivo).",
          "Puerta B cerrada por mantenimiento hasta las 10:00 AM."
        ]
      },
      {
        key: "canaval",
        title: "Estación Canaval y Moreyra",
        tiempo: "5 min",
        dinero: "S/ 3.20",
        linea: "Expreso 1 / Alimentador San Isidro",
        beneficios: [
          "Acceso rápido al centro financiero y estación de bicicletas públicas.",
          "Pantallas en tiempo real con tiempos exactos de llegada."
        ],
        restricciones: [
          "Alta demanda entre 07:45 AM y 09:00 AM.",
          "No se permite abordar con bicicletas plegables en hora punta."
        ]
      },
      {
        key: "angamos",
        title: "Paradero Angamos / Arequipa",
        tiempo: "2 min",
        dinero: "S/ 2.50",
        linea: "Corredor Azul 301 / 305",
        beneficios: [
          "Tarifa plana de S/ 2.50 y conexión inmediata con ciclovía Av. Arequipa.",
          "Paradero accesible con rampa para movilidad reducida."
        ],
        restricciones: [
          "Paradero al aire libre sin techo.",
          "Detención máxima de 20 segundos por unidad."
        ]
      }
    ];

    let currentStationIdx = 0;
    const actionStatus = document.querySelector("#action-status");

    const renderStation = (idx) => {
      const st = stationsData[idx % stationsData.length];
      document.querySelector("#estacion-title").textContent = st.title;
      document.querySelector("#st-tiempo").textContent = st.tiempo;
      document.querySelector("#st-dinero").textContent = st.dinero;
      document.querySelector("#st-linea").textContent = st.linea;
      document.querySelector("#st-beneficios").innerHTML = st.beneficios.map((b) => `<li>${b}</li>`).join("");
      document.querySelector("#st-restricciones").innerHTML = st.restricciones.map((r) => `<li>${r}</li>`).join("");
    };

    document.querySelector("#form-filtros-seg2")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.querySelector("#seg2-estacion")?.value;
      const foundIdx = stationsData.findIndex((s) => s.key === val);
      if (foundIdx >= 0) {
        currentStationIdx = foundIdx;
        renderStation(currentStationIdx);
      }
      if (actionStatus) {
        actionStatus.textContent = "✓ Información de estación y horarios actualizada.";
        actionStatus.className = "status-message is-success";
      }
    });

    document.querySelector("#btn-next-station")?.addEventListener("click", () => {
      currentStationIdx = (currentStationIdx + 1) % stationsData.length;
      renderStation(currentStationIdx);
      if (actionStatus) {
        actionStatus.textContent = "↻ Mostrando otra estación disponible en tu corredor.";
        actionStatus.className = "status-message";
      }
    });

    document.querySelector("#btn-accept-station")?.addEventListener("click", () => {
      if (actionStatus) {
        actionStatus.textContent = `✓ Estación confirmada: ${stationsData[currentStationIdx].title}.`;
        actionStatus.className = "status-message is-success";
      }
    });

    document.querySelector("#ai-criteria-select")?.addEventListener("change", (e) => {
      const criteria = e.target.value;
      const mapText = {
        congestion: "Clasificación IA — Nivel A (Menor congestión): Estación Central tiene 35% menos fila en andén.",
        rapidez: "Clasificación IA — Nivel A+ (Menor tiempo): Estación Canaval reduce el traslado total a 21 minutos.",
        economia: "Clasificación IA — Nivel A (Menor costo): Paradero Angamos mantiene tarifa única de S/ 2.50."
      };
      if (aiOutput) aiOutput.innerHTML = `<strong>${mapText[criteria]}</strong>`;
      if (aiStatus) {
        aiStatus.textContent = "Criterio de clasificación actualizado por el usuario.";
        aiStatus.className = "status-message is-success";
      }
    });

    // Grupos de viajeros
    const chatDrawer = document.querySelector("#group-chat-drawer");
    const activeGroupTitle = document.querySelector("#active-group-title");
    const groupMessages = document.querySelector("#group-messages");

    document.querySelectorAll("[data-join-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const groupName = btn.dataset.joinGroup;
        if (chatDrawer && activeGroupTitle) {
          chatDrawer.hidden = false;
          activeGroupTitle.textContent = `Conectado a: ${groupName}`;
          chatDrawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });

    document.querySelector("#form-group-msg")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.querySelector("#group-msg-input");
      const text = input?.value.trim();
      if (!text || !groupMessages) return;

      const p = document.createElement("p");
      p.innerHTML = `<strong>Tú (Ahora):</strong> ${text}`;
      groupMessages.appendChild(p);
      input.value = "";
    });
  }

  /* ========================================================================
     4. LÓGICA ESPECÍFICA SEGMENTO 3: ACCESIBILIDAD, VOZ Y GUÍA PASO A PASO
     ======================================================================== */
  if (page === "seg3") {
    // 4.1 Tamaño de letra (A+ / A-) y Alto Contraste
    let fontScale = 1;
    const a11yStatus = document.querySelector("#a11y-status");

    const updateFontScale = () => {
      document.documentElement.style.setProperty("--font-scale", fontScale.toFixed(2));
      if (a11yStatus) {
        a11yStatus.textContent = `Tamaño de letra: ${Math.round(fontScale * 100)}%`;
      }
    };

    document.querySelector("#btn-font-inc")?.addEventListener("click", () => {
      fontScale = Math.min(1.3, fontScale + 0.1);
      updateFontScale();
    });

    document.querySelector("#btn-font-dec")?.addEventListener("click", () => {
      fontScale = Math.max(0.9, fontScale - 0.1);
      updateFontScale();
    });

    document.querySelector("#btn-contrast")?.addEventListener("click", (e) => {
      const btn = e.currentTarget;
      const isHigh = document.body.dataset.contrast === "high";
      if (isHigh) {
        delete document.body.dataset.contrast;
        btn.setAttribute("aria-pressed", "false");
        if (a11yStatus) a11yStatus.textContent = "Contraste estándar activado";
      } else {
        document.body.dataset.contrast = "high";
        btn.setAttribute("aria-pressed", "true");
        if (a11yStatus) a11yStatus.textContent = "Modo Alto Contraste activado";
      }
    });

    // 4.2 Guía paso a paso con barra de progreso (Atrás / Siguiente)
    const steps = [
      {
        heading: "Di o escribe a dónde quieres ir",
        instruction: "Presiona el botón grande del micrófono y di el nombre del lugar al que deseas viajar.",
        progress: 33
      },
      {
        heading: "Revisa y confirma lo que entendió la IA",
        instruction: "Verifica la transcripción de tu voz, revisa el porqué de la ruta y presiona Aceptar.",
        progress: 66
      },
      {
        heading: "Confirma tu ubicación y envía tu viaje",
        instruction: "Comprueba tu paradero de partida o presiona ¿Te perdiste? si necesitas ayuda.",
        progress: 100
      }
    ];

    let currentStep = 0;
    const btnPrev = document.querySelector("#btn-step-prev");
    const btnNext = document.querySelector("#btn-step-next");

    const renderStep = () => {
      const step = steps[currentStep];
      document.querySelector("#step-number").textContent = String(currentStep + 1);
      document.querySelector("#step-heading").textContent = step.heading;
      document.querySelector("#step-instruction").textContent = step.instruction;
      document.querySelector("#step-percent").textContent = `Progreso: ${step.progress}%`;
      const bar = document.querySelector("#guide-progress");
      if (bar) bar.value = step.progress;

      if (btnPrev) btnPrev.disabled = currentStep === 0;
      if (btnNext) btnNext.textContent = currentStep === steps.length - 1 ? "Finalizar guía ✓" : "Siguiente →";
    };

    btnPrev?.addEventListener("click", () => {
      if (currentStep > 0) {
        currentStep -= 1;
        renderStep();
      }
    });

    btnNext?.addEventListener("click", () => {
      if (currentStep < steps.length - 1) {
        currentStep += 1;
        renderStep();
      }
    });

    // 4.3 Interfaz de Voz y Control de Transcripción IA
    const btnMic = document.querySelector("#btn-voice-talk");
    const micLabel = document.querySelector("#mic-label");
    const transOutput = document.querySelector("#transcription-output");
    const manualWrapper = document.querySelector("#manual-input-wrapper");
    const manualInput = document.querySelector("#manual-destination-input");
    const sendStatus = document.querySelector("#send-status");

    const voicePhrases = [
      '"Quiero ir al Hospital Rebagliati sin hacer trasbordos difíciles"',
      '"Necesito llegar al Mercado Central pagando tarifa normal"',
      '"Llévame a la Plaza San Martín en un bus directo"'
    ];
    let voiceIdx = 0;

    btnMic?.addEventListener("click", () => {
      btnMic.classList.add("is-listening");
      btnMic.setAttribute("aria-pressed", "true");
      if (micLabel) micLabel.textContent = "Escuchando voz...";

      setTimeout(() => {
        voiceIdx = (voiceIdx + 1) % voicePhrases.length;
        if (transOutput) transOutput.textContent = voicePhrases[voiceIdx];
        btnMic.classList.remove("is-listening");
        btnMic.setAttribute("aria-pressed", "false");
        if (micLabel) micLabel.textContent = "Pulsa para hablar";
        if (sendStatus) {
          sendStatus.textContent = "Transcripción lista. Revisa si es correcta.";
          sendStatus.className = "status-message";
        }
      }, 900);
    });

    document.querySelector("#btn-trans-accept")?.addEventListener("click", () => {
      if (manualWrapper && !manualWrapper.hidden && manualInput?.value.trim()) {
        if (transOutput) transOutput.textContent = `"Ir a ${manualInput.value.trim()}"`;
        manualWrapper.hidden = true;
      }
      if (sendStatus) {
        sendStatus.textContent = "✓ Transcripción aceptada. Ya puedes enviar tu viaje.";
        sendStatus.className = "status-message is-success";
      }
    });

    document.querySelector("#btn-trans-alt")?.addEventListener("click", () => {
      voiceIdx = (voiceIdx + 1) % voicePhrases.length;
      if (transOutput) transOutput.textContent = voicePhrases[voiceIdx];
    });

    document.querySelector("#btn-trans-delete")?.addEventListener("click", () => {
      if (transOutput) transOutput.textContent = "(Transcripción borrada. Pulsa el micrófono o usa Manual)";
      if (sendStatus) sendStatus.textContent = "";
    });

    document.querySelector("#btn-trans-manual")?.addEventListener("click", () => {
      if (manualWrapper) {
        manualWrapper.hidden = !manualWrapper.hidden;
        if (!manualWrapper.hidden) manualInput?.focus();
      }
    });

    document.querySelector("#btn-send-route")?.addEventListener("click", () => {
      if (sendStatus) {
        sendStatus.textContent = "✓ ¡Viaje enviado y confirmado! Dirígete al paradero indicado.";
        sendStatus.className = "status-message is-success";
      }
    });

    // 4.4 Ubicación actual y botón "¿Te perdiste?"
    document.querySelector("#select-ubicacion")?.addEventListener("change", (e) => {
      const locText = document.querySelector("#current-location-text");
      if (locText) locText.textContent = e.target.value;
    });

    document.querySelector("#btn-help-assistant")?.addEventListener("click", () => {
      const helpBox = document.querySelector("#assistant-help-response");
      if (helpBox) helpBox.hidden = !helpBox.hidden;
    });
  }
});