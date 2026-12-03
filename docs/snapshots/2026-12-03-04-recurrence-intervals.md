# 08.03 — Intervalos y bordes de fecha

Basea8c4b5a; WIP0046 aún sin publicar. Contexto/evidencia única docs/RECURRENCE_INTERVALS.md; ficha operativa CURRENT_STATE.md. No reauditar ni reconstruir plantillas/rutas/ida-regreso cerradas.

Implementados intervalos1–12, ancla, SQLguard, cola de renovación justa, ventanas vacías y horizonte monótono. Pruebas14/14dirigidasPASS;109completa dio108PASS/1FAIL por periodo del fixture al cruzar medianoche. Corregidos periodo explícito de7salidas, fecha/hora futura conjunta y visibilidad/conteo de viajes nocturnos;9/9bordesPASS. Chromium final con reloj aisladoPASS124.537s, GroundPASS31.869s y capturas390/1280 inspeccionadas. Recoger110suite /tmp/recurrence-intervals-full-suite-final.log y publicar solo tras comprobar CI/deploy/health0046/assets/Pages. Migración aditiva, no datos borrados; pagos reales deshabilitados.
