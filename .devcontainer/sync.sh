#!/usr/bin/env bash
# Avvia (una sola volta) un aggiornamento automatico da GitHub ogni 15 secondi.
# Scarica solo se non ci sono modifiche locali non salvate, così non sovrascrive nulla.
# Il server di sviluppo (astro dev) ricarica l'anteprima da solo quando i file cambiano.
cd "$(dirname "$0")/.." || exit 1
if pgrep -f "one-team-autosync" >/dev/null; then echo "Aggiornamento automatico già attivo."; exit 0; fi
nohup bash -c 'exec -a one-team-autosync bash -c "
  while true; do
    if [ -z \"\$(git status --porcelain --untracked-files=no)\" ]; then
      before=\$(git rev-parse HEAD); git pull --ff-only -q >/dev/null 2>&1
      [ \"\$before\" != \"\$(git rev-parse HEAD)\" ] && grep -q content/assets.json <(git diff --name-only \$before HEAD) && npx astro dev stop >/dev/null 2>&1
    fi
    curl -s -o /dev/null http://localhost:4321/ || (ASTRO_TELEMETRY_DISABLED=1 npx astro dev --host 0.0.0.0 --port 4321 >/tmp/astro-dev.log 2>&1)
    sleep 15
  done"' >/tmp/one-team-autosync.log 2>&1 &
echo "Aggiornamento automatico attivo: l'anteprima si aggiorna da sola entro ~15 secondi da ogni modifica su GitHub."
