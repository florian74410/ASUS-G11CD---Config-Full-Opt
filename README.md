# ASUS G11CD — CONFIG FULL OPT 🔧

Base de données matérielle locale : **un JSON par référence, un tableau de bord unique**.

## 🖥️ Dashboard Web local (recommandé)

Sous Linux Mint, après `git clone` ou `git pull` :

```bash
python3 scripts/serve.py
```

Ouvrir **http://127.0.0.1:8765** dans Firefox. Pour arrêter : `Ctrl+C`.

- Tableau de bord : compteurs, budget et répartition par catégorie
- Inventaire : tous les composants, recherche et filtres ; bouton « Modifier » pour saisir le prix neuf d’époque, l’estimation d’occasion et leurs sources directement dans la fiche JSON locale
- Budget : acquisitions réelles et frais de livraison, sans confondre avec les offres
- **Projet & montage** : suivi du watercooling, préparation du montage dans le G11CD et évolutions CPU envisagées
- **Achats à installer** : composants achetés mais dont le montage n'est pas encore confirmé ; la RAM installée est documentée en deux fiches distinctes : Ballistix Elite 8 Go (2×4 Go) et CORSAIR VENGEANCE LED 16 Go (2×8 Go), soit 24 Go sur 4 barrettes ; fréquence réellement appliquée à vérifier
- **Inventaire possédé** : CPU, carte mère, RAM, Crucial P3 NVMe (capacité à confirmer) et alimentation Cooler Master 600 W sont enregistrés comme installés/possédés ; le tableau de bord et le budget lisent leurs fiches JSON automatiquement.
- **Lot de 200 €** : ventilation comptable attribuée — carte mère 70 €, CPU 30 €, RAM 35 € (17,50 € attribués comptablement à chaque kit), NVMe 40 €, alimentation 25 €. Total du lot conservé à 200 €.
- Une page par catégorie : CPU, GPU, Motherboard, NVMe, SDD, PSU, Extra, Case, RAM, Cooling
- Clic sur un composant : caractéristiques, benchmarks, FPS, sources, prix et compatibilité
- **Prix neufs d’époque** : le champ `pricing.new_eur` est réservé au prix de lancement neuf ; `pricing.used_eur` correspond à une estimation d’occasion. Les champs peuvent rester vides si aucune source fiable n’est disponible.
- **Actualiser les JSON** : recharge toutes les fiches immédiatement, sans refaire le classeur
- Les photos locales dans `Assets/<Categorie>/` sont détectées automatiquement ; les fiches peuvent aussi référencer des photos produit externes via `images[]` (URL, libellé et source).
- Les champs de prix peuvent inclure `new_price_source`, `used_price_source`, `price_note` et `checked_at` / `new_price_checked_at` / `used_price_checked_at`. La date affichée correspond à la dernière analyse ou modification des prix, pas à la date historique du prix neuf.

Le serveur n'écoute que sur **127.0.0.1** par défaut. L'interface n'envoie aucune donnée à un service tiers.

## 📦 Source de vérité et projet watercooling

Les JSON de `Component/` sont la seule source de vérité pour le catalogue et le budget. La fiche de l'**ARCTIC Liquid Freezer II 240 RGB** est dans [Component/Cooling/arctic-liquid-freezer-ii-240-rgb.json](Component/Cooling/arctic-liquid-freezer-ii-240-rgb.json). Le plan d'installation, les vérifications et les options CPU sont documentés dans [docs/projet-watercooling-g11cd.md](docs/projet-watercooling-g11cd.md). L'achat est enregistré séparément dans [docs/achats-materiel.md](docs/achats-materiel.md).

L'installation dans le châssis n'est pas encore validée. Les dimensions, la fixation AM4, l'état du watercooling et les éventuelles modifications du boîtier doivent être vérifiés avant toute découpe.

## 📊 Export Excel facultatif

`Configuration.xlsx` est l'export de travail régénéré localement depuis les JSON. `Configuration_Catalogue.xlsx` est le classeur catalogue distinct, rafraîchi par GitHub Actions lors des changements de fiches :

```bash
python3 -m pip install -r requirements.txt
python3 scripts/sync_components.py
libreoffice --calc Configuration.xlsx
```

**Les JSON de `Component/` sont la seule source de vérité.** Les modifications manuelles du classeur seront écrasées lors de sa régénération.

Documentation : [DOCUMENTATION.md](DOCUMENTATION.md) · [Budget](BUDGET.md) · [Roadmap](ROADMAD.md).
