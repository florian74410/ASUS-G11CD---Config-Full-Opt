# Projet watercooling — ASUS G11CD

## Objectif

Préparer l'installation du **ARCTIC Liquid Freezer II 240 RGB** acheté d'occasion pour refroidir le Ryzen 7 1700X actuel, tout en gardant ouverte une évolution AM4 vers un Ryzen 5 5600X ou un Ryzen 7 5700X3D.

> **État actuel : acheté, installation non réalisée.** Aucune compatibilité physique avec le châssis n'est encore confirmée. Ne pas découper le boîtier avant d'avoir relevé les dimensions et testé les emplacements.

## Matériel et coût confirmé

La fiche structurée de référence est [Component/Cooling/arctic-liquid-freezer-ii-240-rgb.json](../Component/Cooling/arctic-liquid-freezer-ii-240-rgb.json). Elle est la source de vérité pour le catalogue et le budget.

- Modèle exact : **ARCTIC Liquid Freezer II 240 RGB** (série II, pas série III).
- Format annoncé : radiateur 240 mm.
- Achat d'occasion Leboncoin.
- Prix du composant : 20,00 €.
- Frais de transaction sécurisée : 1,70 €.
- Livraison Mondial Relay : 7,49 €.
- **Total payé : 29,19 €**.
- Compatibilité AM4/AM5 et RGB rapportés par l'annonce ; accessoires et état réel à vérifier.

Le coût d'acquisition dans le JSON inclut le composant et les frais de transaction (21,70 €), tandis que la livraison est enregistrée séparément (7,49 €). Cela permet au tableau de bord de calculer le total payé de 29,19 € sans présenter les frais de transaction comme de la livraison.

## Inventaire actuel et coût du lot

Le lot CPU + carte mère + RAM + SSD NVMe + alimentation a coûté 200 € au total. Pour le suivi par composant, la répartition convenue est : carte mère 70 €, Ryzen 7 1700X 30 €, RAM 24 Go 35 €, Crucial P3 40 € et alimentation Cooler Master RS-600-ACAB-B1 600 W 25 €. Cette répartition totalise exactement 200 € ; le SSD ne doit pas être ajouté une seconde fois au budget. Le coût total connu du projet, en ajoutant le boîtier à 30 € et le watercooling à 29,19 €, est de 259,19 €.

Le SSD est identifié comme un **Crucial P3 PCIe 3.0**, mais sa capacité exacte reste à confirmer. La fiche du composant laisse donc la capacité vide jusqu'à vérification dans le BIOS, sous Linux avec un outil NVMe/SMART, ou sur l'étiquette du SSD. L'alimentation enregistrée est une **Cooler Master RS-600-ACAB-B1 600 W** ; vérifier son étiquette et son état avant d'y associer une carte graphique très gourmande.

## Mémoire vive actuelle

La RAM installée est désormais identifiée dans [sa fiche JSON](../Component/RAM/RAM_24GB_BALLISTIX_CORSAIR_MIX.json) : **24 Go au total sur quatre barrettes** — 2× Ballistix Elite BLE4G4D30AEEA.K8FD de 4 Go et 2× CORSAIR VENGEANCE LED CMU16GX4M2C3000C15 de 8 Go. Les deux kits sont mélangés. Leurs références sont annoncées DDR4-3000, mais la fréquence active et la stabilité avec quatre DIMM sur le Ryzen 7 1700X restent à vérifier. Le processeur est officiellement spécifié jusqu’à DDR4-2667 ; le profil 3000 MT/s dépend du BIOS, de la carte mère et de la stabilité réelle. Pour la carte mère TUF B450M-PLUS GAMING, répartir si possible les barrettes pour avoir un module de 4 Go et un module de 8 Go sur chaque canal (12 Go par canal), afin d’équilibrer le dual-channel. ASUS recommande des modules de même latence CAS et indique que quatre DIMM peuvent demander davantage de marge thermique et de réglages.

## Réglage RAM et overclocking — à faire quand la machine sera opérationnelle

L'objectif est d'abord de démarrer avec des réglages stables, puis d'optimiser la mémoire sans sacrifier la fiabilité en jeu. Les deux kits sont annoncés DDR4-3000, avec des profils différents : Ballistix 4 Go CL15-16-16 et CORSAIR 8 Go CL15-17-17-35, tous deux à 1,35 V. Le CL15 est déjà correct ; il n'est pas nécessaire de chercher immédiatement des timings plus serrés.

Ordre de travail prévu :

1. Relever le modèle exact de carte mère, la version du BIOS et les emplacements des quatre barrettes.
2. Démarrer avec les réglages automatiques et relever la fréquence/timings réellement appliqués.
3. Vérifier la stabilité à la fréquence de base, puis essayer le profil DOCP/XMP si disponible.
4. Ne tenter DDR4-3000 qu'en surveillant la stabilité : le Ryzen 7 1700X est officiellement spécifié jusqu'à DDR4-2667 et quatre DIMM de deux kits mélangés peuvent limiter la fréquence atteignable.
5. Tester la mémoire après chaque changement ; ne modifier qu'un paramètre à la fois et revenir au dernier réglage stable en cas d'erreur, de gel ou de redémarrage.
6. N'envisager des timings manuels plus serrés qu'une fois la fréquence stable. Priorité à la stabilité et aux performances réelles en jeu, pas au chiffre le plus élevé.

Aucun overclocking ni timing optimisé n'est considéré comme réalisé à ce stade : les valeurs actives et les résultats de tests devront être relevés sur la machine réelle.

## Processeurs envisagés

| Processeur | Rôle | Points à vérifier |
| --- | --- | --- |
| AMD Ryzen 7 1700X | CPU actuel | Tester les températures et la stabilité après montage. |
| AMD Ryzen 5 5600X | Évolution possible | Confirmer la référence exacte de la carte mère et le BIOS compatible. |
| AMD Ryzen 7 5700X3D | Cible gaming AM4 éventuelle | Confirmer le support BIOS/carte mère avant achat ; surveiller les températures en charge. |

Les processeurs futurs sont des pistes, pas des achats confirmés. Le TDP seul ne permet pas de prédire exactement les températures.

## Plan d'installation

### Avant d'ouvrir ou de modifier le châssis

- [ ] Photographier l'intérieur du G11CD et relever la référence exacte de la carte mère.
- [ ] Mesurer les espaces disponibles en façade et en partie supérieure.
- [ ] Vérifier les dimensions complètes du radiateur, des ventilateurs et leur épaisseur cumulée.
- [ ] Vérifier les conflits possibles avec la carte mère, la RAM, l'alimentation, les câbles et les baies.
- [ ] Confirmer que le kit de fixation AMD AM4 est présent et adapté.
- [ ] Contrôler visuellement les tuyaux, le radiateur, le bloc-pompe, les ventilateurs, les connecteurs et toute trace de fuite ou de corrosion.
- [ ] Faire un montage à blanc sans découpe et définir un cheminement de tuyaux sans pliure serrée.

### Si aucune position ne convient

- [ ] Comparer d'abord un support ou une fixation réversible avec une découpe.
- [ ] Vérifier que toute modification conserve la rigidité du châssis et ne crée pas d'arêtes dangereuses.
- [ ] Démonter et protéger complètement les composants avant tout travail sur le métal ; aucun copeau ne doit rester dans le PC.
- [ ] Ne pas couper tant que les mesures et la position finale ne sont pas validées.

### Après montage

- [ ] Vérifier les branchements de la pompe et des ventilateurs selon la notice du modèle exact.
- [ ] Démarrer et vérifier l'absence de bruit mécanique anormal et de fuite.
- [ ] Contrôler les températures au repos puis en charge progressive avec un outil de surveillance.
- [ ] Noter température ambiante, logiciel, durée de test et résultats ; arrêter le test si les températures deviennent anormales.
- [ ] Vérifier que le flux d'air du boîtier reste suffisant.

## Règles de tenue des données

- Le JSON dans Component/Cooling/ est la source de vérité du composant ; Configuration.xlsx est un export régénérable.
- Ne pas inventer de prix de marché, de mesures thermiques ou d'accessoires inclus.
- L'état reste purchased jusqu'à l'installation physique ; ne passer à installed qu'après montage confirmé.
- Ajouter les mesures réelles et les photos du montage seulement lorsqu'elles seront disponibles.
