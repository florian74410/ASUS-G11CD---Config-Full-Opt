# Dashboard local

Lancer `python3 scripts/serve.py`, puis ouvrir `http://127.0.0.1:8765`. Le navigateur recharge les JSON à chaque clic sur **Actualiser les JSON**. Aucun serveur externe, aucune dépendance supplémentaire. L'application reste liée à localhost par défaut.

## Fonctions de l’interface
- Recherche étendue : nom, fabricant, identifiant, socket et caractéristiques techniques.
- Tri par nom, catégorie, prix indicatif ou statut ; filtres réinitialisables.
- Export CSV de la sélection filtrée, compatible avec les tableurs français.
- Indicateurs de complétude du catalogue : photos, prix et spécifications manquants.
- Navigation dédiée à chaque catégorie, y compris HDD.

Les données restent locales : l’export est généré dans le navigateur à partir des fiches chargées.
