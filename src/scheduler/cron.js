// =============================================
// src/scheduler/cron.js — Agendador de Tarefas
// =============================================
// Este módulo agenda a execução automática do scraper
// usando node-cron. Ex: rodar a cada 60 minutos.
// =============================================

// TODO (Etapa 6): Implementar o agendador

/**
 * Inicia o agendador de checagem de preços
 */
function startScheduler() {
  // Será implementado na Etapa 6
  const interval = process.env.CHECK_INTERVAL_MINUTES || 60;
  console.log(`[Scheduler] Agendador configurado para rodar a cada ${interval} minutos.`);
  console.log('[Scheduler] (Implementação completa na Etapa 6)');
}

module.exports = { startScheduler };
