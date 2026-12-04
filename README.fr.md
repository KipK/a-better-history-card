# a-better-history-card

Une paire de cartes Lovelace pour Home Assistant qui exposent toutes les capacités du composant web
[`@kipk/ha-better-history`](https://www.npmjs.com/package/@kipk/ha-better-history) —
graphiques d'historique multi-entités avec style par série, groupes, superpositions climat, et plus encore.

## Variantes

| Type de carte                         | Description                                                   |
| ------------------------------------- | ------------------------------------------------------------- |
| `custom:a-better-history-card`        | Graphique inline affiché directement dans la grille Lovelace. |
| `custom:a-better-history-button-card` | Bouton qui ouvre le graphique dans une boîte de dialogue.     |

Les deux variantes partagent le même schéma de configuration et le même éditeur visuel.

---

## Fonctionnalités

### Graphiques des attributs d'entités — ce que l'historique natif de HA ne peut pas faire

Le panneau d'historique natif de Home Assistant ne trace que les **états des entités**. Or, de
nombreuses valeurs utiles dans HA se trouvent dans les **attributs** des entités — la température
actuelle d'un thermostat climat, le niveau de batterie d'un capteur, la puissance consommée d'une
prise connectée, la position d'un volet, etc. Ces valeurs sont invisibles dans l'historique intégré.

`ha-better-history` trace les attributs comme des séries à part entière. Vous pouvez mélanger séries
d'état et séries d'attributs sur le même graphique, avec couleurs, libellés et groupes
indépendants :

```yaml
series:
  - entity: climate.living_room
    attribute: current_temperature   # invisible dans l'historique natif HA
    label: Temp. intérieure
    group: temperature
  - entity: sensor.outdoor_temperature
    label: Temp. extérieure
    group: temperature               # partage le même graphique
```

> Les attributs HA ne portant aucune métadonnée d'unité, déclarez les unités via `attribute_units`
> pour que les séries puissent être regroupées sur une échelle commune — voir l'option [`attribute_units`](#données).
> Les chips d'attributs ajoutées avec le sélecteur visuel peuvent aussi être éditées directement :
> clic droit sur la chip (ou appui long sur écran tactile) pour définir son `unit` et son
> `group` avant l'enregistrement dans la configuration de la carte.

### Autres points forts

- **Multi-entités, multi-attributs** — combinez autant de séries que nécessaire sur un seul graphique.
- **Groupes** — regroupez les séries sur le même graphique par unité ou `group` explicite (ex. toutes les températures ensemble, toutes les humidités ensemble).
- **Style par série** — couleur, mode de ligne (escalier / ligne / colonne) et épaisseur par série.
- **Superposition climat** — état chauffe/refroidissement visualisé en bande de fond sur les séries clima.
- **Plage temporelle flexible** — fenêtre glissante relative (ex. dernières 48 h) ou plage de dates fixe, avec sélecteur de dates optionnel dans le graphique.
- **Barre d'outils** — panneau outils optionnel avec sélecteur de zoom, boutons de mode ligne et export/import des données JSON.
- **Export YAML de carte dashboard** — capturer le graphique comme configuration de carte normale ou bouton, puis la copier dans Home Assistant.
- **Deux variantes de carte** — graphique inline dans la grille du tableau de bord, ou bouton qui ouvre une boîte de dialogue.
- **Éditeur visuel** — éditeur complet à onglets ; aucun YAML requis.

---

## Captures d'écran

### Cartes

![Screenshot](./assets/screens/dialog.png)
![Screenshot](./assets/screens/attributes_picker.png)
![Screenshot](./assets/screens/card-1graph.png)
![Screenshot](./assets/screens/card-2graphs.png)

### Ecran Configuration

![Screenshot](./assets/screens/config.png)

---

## Installation

### Via le Marketplace de Home Assistant (HACS)

<!-- ha-marketplace:exclude-start -->
[![Ouvrir votre instance Home Assistant et ouvrir un dépôt dans le Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=KipK&repository=a-better-history-card&category=plugin)

Home Assistant antérieur à 2026.11 : [ouvrir dans HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=KipK&repository=a-better-history-card&category=plugin).
<!-- ha-marketplace:exclude-end -->

1. Ajoutez ce dépôt comme dépôt personnalisé dans le Marketplace (HACS avant Home Assistant 2026.11) (type : **Dashboard**).
2. Installez **a-better-history-card** depuis le Marketplace (HACS avant Home Assistant 2026.11).
3. Videz le cache du navigateur et rechargez Home Assistant.

### Manuelle

1. Téléchargez `a-better-history-card.js` depuis la dernière release.
2. Copiez-le dans `www/community/a-better-history-card/`.
3. Ajoutez-le comme ressource Lovelace :

```yaml
url: /local/community/a-better-history-card/a-better-history-card.js
type: module
```

---

## Configuration via l'interface

Les deux cartes disposent d'un éditeur visuel complet accessible depuis le sélecteur de cartes Lovelace.
L'éditeur est organisé en onglets :

- **Entités** — ajouter, supprimer, réordonner et grouper les séries entité/attribut via le sélecteur de séries.
- **Plage** — choisir une fenêtre relative en heures ou une plage de dates absolue avec un sélecteur de dates.
- **Affichage** — activer/désactiver le sélecteur de dates, le sélecteur d'entités, la légende, le tooltip, la grille, l'axe et la superposition climat.
- **Style** — définir le mode de ligne global, l'épaisseur de ligne et l'apparence du titre.
- **En-tête** — configurer les boutons d'export de carte, outils, bascule des contrôles et plein écran.
- **Bouton** _(variante button-card uniquement)_ — définir le libellé, l'icône, la couleur et l'effet de survol du bouton.
- **Avancé** — activer `debug_performance` et configurer `attribute_units`.

Toutes les options sont configurables via l'interface sans écrire de YAML.

### Export YAML d'une carte dashboard

L'action **Créer une carte** capture une seule fois le graphique courant. Le dialogue bascule immédiatement entre le YAML `custom:a-better-history-card` et `custom:a-better-history-button-card` sans reprendre d'instantané. Copiez le résultat puis collez-le manuellement dans l'éditeur de code d'une carte Home Assistant ; aucun dashboard n'est modifié automatiquement.

Cet export de configuration est distinct de l'export JSON des données du panneau Outils : aucun point historique n'est inclus. Une fenêtre glissante non zoomée reste relative, tandis qu'un zoom ou une plage du sélecteur de dates devient une plage absolue ISO. Les targets area/device/floor/label sont figées sous forme d'entités résolues. Les séries temporairement masquées dans la légende restent incluses. Un override d'axe présent uniquement sur un enfant climate auto-développé ne peut pas être représenté, et les données d'historique JSON importées ne peuvent pas devenir une carte.

<img width="1038" height="765" alt="image" src="https://github.com/user-attachments/assets/6e9940c0-d44d-4435-8c06-96b17570b3e2" />

### Unité et groupe des chips d'attributs

Quand vous ajoutez des attributs avec le sélecteur visuel, chaque attribut sélectionné apparaît sous
forme de chip. Faites un clic droit sur une chip d'attribut, ou un appui long sur écran tactile, pour
ouvrir un petit éditeur avec :

- **Unité** — enregistrée comme `unit`, affichée dans la légende/le tooltip et utilisée par le graphique pour choisir les échelles compatibles.
- **Groupe** — enregistré comme `group` ; les attributs avec le même groupe partagent le même graphique.

La chip d'une entité numérique ajoutée avec le sélecteur de cibles ouvre un éditeur similaire avec
**Décimales**, **Unité** (préremplie avec l'unité que Home Assistant indique pour l'entité ; vider le
champ y revient) et **Groupe**. Les entités déclarées dans la configuration de la carte se modifient
en YAML.

Les groupes purement numériques (`1`, `2`, etc.) sont des alias spéciaux basés sur l'ordre des
graphiques : `1` rattache la série au premier graphique numérique existant, `2` au deuxième, etc.
C'est utile pour rattacher un attribut ajouté à un graphique déjà plus bas dans la carte sans
renommer toutes les séries de ce graphique.

---

## Exemples YAML

### (a) Carte graphique minimale

```yaml
type: custom:a-better-history-card
entities:
  - sensor.outdoor_temperature
  - sensor.indoor_temperature
```

### (b) Graphique riche — multi-entités avec séries d'attributs

```yaml
type: custom:a-better-history-card
title: Vue d'ensemble climat
range_mode: relative
hours: 48
show_legend: true
show_tooltip: true
show_grid: true
show_scale: true
show_date_picker: true
show_entity_picker: false
show_tools_button: true
show_controls_toggle: true
line_mode: line
line_width: 2
series:
  - entity: climate.living_room
    attribute: current_temperature
    label: Temp. intérieure
    color: "#42a5f5"
    group: temperature
    line_mode: line
    line_width: 2.5
    show_points: true
    point_radius: 3
  - entity: climate.living_room
    attribute: humidity
    label: Humidité
    color: "#66bb6a"
    group: humidity
    unit: "%"
  - entity: sensor.outdoor_temperature
    label: Temp. extérieure
    color: "#ef5350"
    group: temperature
attribute_units:
  climate.living_room.humidity: "%"
```

### (c) Carte bouton

```yaml
type: custom:a-better-history-button-card
button_label: Voir l'historique
button_icon: mdi:chart-line
button_show_name: true
button_show_icon: true
button_hover_effect: true
entities:
  - sensor.power_consumption
range_mode: relative
hours: 24
show_legend: true
```

---

## Référence des options

Toutes les options sont facultatives sauf indication contraire. Les valeurs par défaut sont appliquées par `normalizeConfig()`.

### Données

| Option            | Type                     | Défaut | Description                                                                                                           |
| ----------------- | ------------------------ | ------ | --------------------------------------------------------------------------------------------------------------------- |
| `entities`        | `string[]`               | —      | Liste simplifiée d'identifiants d'entités à afficher comme séries d'état.                                             |
| `series`          | `CardSeriesConfig[]`     | —      | Définitions de séries explicites (voir [Options de série](#options-de-série) ci-dessous). Prioritaire sur `entities`. |
| `attribute_units` | `Record<string, string>` | —      | Table `entity_id.attribut` → unité. Indispensable pour les séries d'attributs — voir la note ci-dessous.              |

> **Pourquoi `attribute_units` est nécessaire.**
> Les _états_ d'entités dans Home Assistant portent un attribut `unit_of_measurement` que le composant
> peut lire automatiquement. Les _attributs_ d'entités (par ex. `current_temperature` d'une entité
> `climate`, `battery` d'un traqueur d'appareil, etc.) **n'ont aucune métadonnée d'unité** — Home
> Assistant ne les expose tout simplement pas. Sans unité déclarée, `ha-better-history` ne peut pas
> associer l'attribut à d'autres séries pour le groupement d'axe Y ni l'afficher correctement dans
> le tooltip.
>
> Déclarez l'unité de chaque série d'attributs que vous souhaitez regrouper :
>
> ```yaml
> attribute_units:
>   climate.living_room.current_temperature: "°C"
>   climate.living_room.humidity: "%"
> ```
>
> La clé est au format `entity_id.nom_attribut`. La valeur est la chaîne d'unité affichée dans le
> tooltip et utilisée pour regrouper les séries compatibles via `group`.
>
> Pour les attributs ajoutés via le sélecteur visuel, vous pouvez définir l'unité directement depuis
> le popup de la chip d'attribut au lieu de maintenir une entrée globale dans `attribute_units`.

### Plage

| Option       | Type                         | Défaut       | Description                                                         |
| ------------ | ---------------------------- | ------------ | ------------------------------------------------------------------- |
| `range_mode` | `"relative"` \| `"absolute"` | `"relative"` | Fenêtre glissante relative ou plage de dates fixe.                  |
| `hours`      | `number`                     | `24`         | Taille de la fenêtre en heures quand `range_mode` est `"relative"`. |
| `start_date` | Chaîne ISO                   | —            | Début de la plage quand `range_mode` est `"absolute"`.              |
| `end_date`   | Chaîne ISO                   | —            | Fin de la plage quand `range_mode` est `"absolute"`.                |

### Affichage

| Option                     | Type      | Défaut  | Description                                                                                |
| -------------------------- | --------- | ------- | ------------------------------------------------------------------------------------------ |
| `show_date_picker`         | `boolean` | `false` | Afficher le sélecteur de plage de dates dans le graphique.                                 |
| `show_entity_picker`       | `boolean` | `false` | Afficher le sélecteur d'entités/attributs dans le graphique.                               |
| `show_legend`              | `boolean` | `true`  | Afficher la légende des séries.                                                            |
| `show_tooltip`             | `boolean` | `true`  | Afficher le tooltip au survol.                                                             |
| `show_grid`                | `boolean` | `true`  | Afficher les lignes de grille.                                                             |
| `show_scale`               | `boolean` | `true`  | Afficher les graduations, lignes et libellés d'axe.                                        |
| `show_controls`            | `boolean` | `true`  | Visibilité initiale des contrôles date/entités (quand `show_controls_toggle` est activé).  |
| `show_export_button`       | `boolean` | `true`  | Afficher le bouton d'export dans le panneau outils. Nécessite `show_tools_button: true`.   |
| `show_import_button`       | `boolean` | `false` | Afficher le bouton d'import dans le panneau outils. Nécessite `show_tools_button: true`.   |
| `show_time_range_selector` | `boolean` | `true`  | Afficher le sélecteur de zoom dans le panneau outils. Nécessite `show_tools_button: true`. |
| `disable_climate_overlay`  | `boolean` | `false` | Désactiver la superposition chauffe/refroidissement pour les séries d'entités climat.      |

### Style

| Option              | Type                                | Défaut    | Description                                                                                |
| ------------------- | ----------------------------------- | --------- | ------------------------------------------------------------------------------------------ |
| `title`             | `string`                            | —         | Titre affiché dans l'en-tête de la carte.                                                  |
| `title_font_family` | `string`                            | —         | Famille de police CSS pour le titre (carte inline uniquement).                             |
| `title_font_size`   | `string`                            | —         | Taille de police CSS pour le titre (carte inline uniquement).                              |
| `title_color`       | `string` \| `number[]`              | —         | Couleur CSS ou tableau RGB `[r, g, b]` pour le titre.                                      |
| `card_background_color` | `string` \| `number[]`           | Fond HA   | Couleur CSS ou tableau RGB `[r, g, b]` pour le fond de la carte.                           |
| `card_background_opacity` | `number`                       | `100`     | Opacité du fond de carte de `0` à `100`; une valeur plus basse rend la carte plus transparente. |
| `line_mode`         | `"stair"` \| `"line"` \| `"column"` | `"stair"` | Mode de rendu global pour les séries numériques. Peut être surchargé par série.            |
| `line_width`        | `number` \| `string`                | `2.5`     | Épaisseur de trait globale pour les séries ligne/escalier. Peut être surchargée par série. |

### En-tête & boutons de barre d'outils

Ces boutons sont rendus par la carte au-dessus du composant `ha-better-history`.

| Option                   | Type      | Défaut  | Description                                                                                                                                                       |
| ------------------------ | --------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `show_tools_button`      | `boolean` | `false` | Afficher le bouton outils (`mdi:tools`) qui ouvre le panneau outils.                                                                                              |
| `show_card_export_button` | `boolean` | `true` | Afficher le bouton d'export YAML de carte dashboard. Disponible dans l'onglet En-tête.                                                                            |
| `show_controls_toggle`   | `boolean` | `false` | Afficher le bouton chevron qui bascule la visibilité des contrôles date/entités. N'a de sens que si `show_date_picker` ou `show_entity_picker` est activé.        |
| `show_fullscreen_button` | `boolean` | `false` | Afficher le bouton plein écran. Sur la carte inline, utilise l'API Fullscreen du navigateur ; dans la carte bouton, bascule l'attribut fullscreen de `ha-dialog`. |
| `show_line_mode_buttons` | `boolean` | `true`  | Afficher les boutons escalier/ligne/colonne dans le panneau outils. Nécessite `show_tools_button: true`.                                                          |

### Variante carte bouton

Ces options s'appliquent uniquement à `custom:a-better-history-button-card`.

| Option                | Type                   | Défaut             | Description                                                                  |
| --------------------- | ---------------------- | ------------------ | ---------------------------------------------------------------------------- |
| `button_label`        | `string`               | `"History"`        | Libellé du bouton.                                                           |
| `button_icon`         | `string`               | `"mdi:chart-line"` | Icône MDI affichée sur le bouton.                                            |
| `button_show_name`    | `boolean`              | `true`             | Afficher le libellé du bouton.                                               |
| `button_show_icon`    | `boolean`              | `true`             | Afficher l'icône du bouton.                                                  |
| `button_color`        | `string` \| `number[]` | —                  | Couleur CSS ou tableau RGB `[r, g, b]` pour l'icône et le libellé du bouton. |
| `button_hover_color`  | `string` \| `number[]` | —                  | Couleur CSS ou tableau RGB pour le halo de survol.                           |
| `button_hover_effect` | `boolean`              | `true`             | Activer l'animation de halo au survol.                                       |

### Mise en page

| Option         | Type                                                  | Défaut | Description                                                                                                  |
| -------------- | ----------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------ |
| `grid_options` | `{ columns?: number\|string; rows?: number\|string }` | —      | Écrit par le panneau de mise en page Lovelace — voir [Mise en page & dimensions](#mise-en-page--dimensions). |

### Débogage

| Option              | Type      | Défaut  | Description                                                                                                                       |
| ------------------- | --------- | ------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `debug_performance` | `boolean` | `false` | Active les logs de profilage de performances. **À n'activer que temporairement pour profiler — ne jamais laisser en production.** |

---

## Options de série

Chaque élément de la liste `series` est un objet `CardSeriesConfig`.

Le champ optionnel `decimals` accepte un entier de `0` à `20` pour les valeurs numériques des
infobulles. Par défaut, les états des capteurs suivent la précision Home Assistant et les attributs
conservent leur précision complète. Videz le champ dans l'éditeur pour revenir au mode automatique.

Les axes choisissent indépendamment leur précision selon le pas des graduations et suppriment les
zéros inutiles. La densité des graduations s'adapte à la hauteur du graphique. Le réglage des
infobulles ne modifie ni les données ni les bornes. Un clic droit ou un appui long sur un badge
d'attribut ou d'entité ajouté au graphique permet de régler les décimales. Ces réglages temporaires
sont conservés dans l'export YAML de la carte.

| Option        | Type                                | Défaut     | Description                                                                                                                                                                                       |
| ------------- | ----------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `entity`      | `string`                            | **requis** | Identifiant de l'entité.                                                                                                                                                                          |
| `decimals` | `number` | automatique | Décimales des infobulles, entier `0`–`20` ; sinon précision HA du capteur ou précision complète de l'attribut. |
| `multiplier` | `number` | — | Facteur appliqué à chaque valeur numérique de la série, fini et non nul (décimaux et valeurs négatives acceptés) ; `0` ou une valeur invalide est ignoré et `1` signifie aucune mise à l'échelle. Le modifier recharge l'historique, et les fichiers exportés contiennent les points mis à l'échelle. Par exemple, `60` affiche en valeur par heure une valeur publiée par minute ; réglez `unit` en conséquence. |
| `attribute`   | `string` \| `string[]`              | —          | Chemin(s) d'attribut. Si absent, l'état de l'entité est utilisé.                                                                                                                                  |
| `label`       | `string`                            | —          | Libellé dans la légende. Par défaut : nom convivial de l'entité.                                                                                                                                  |
| `color`       | `string`                            | —          | Couleur CSS (ex. `"#42a5f5"` ou `"var(--primary-color)"`).                                                                                                                                        |
| `unit`        | `string`                            | —          | Surcharge le libellé d'unité affiché dans la légende et le tooltip pour cette série. Permet aussi aux attributs ajoutés depuis le sélecteur d'utiliser cette unité pour le groupement compatible. |
| `group`       | `string`                            | —          | Nom du groupe de graphique partagé. Les valeurs purement numériques (`1`, `2`, etc.) sont des alias d'ordre de graphique ; les noms mixtes restent littéraux.                                     |
| `scale_group` | `string`                            | —          | Alias obsolète de `group`, conservé pour les YAML existants.                                                                                                                                      |
| `scale_mode`  | `"auto"` \| `"manual"`              | `"auto"`   | `"manual"` active `scale_min`/`scale_max`.                                                                                                                                                        |
| `scale_min`   | `number`                            | —          | Minimum de l'axe Y quand `scale_mode: manual`.                                                                                                                                                    |
| `scale_max`   | `number`                            | —          | Maximum de l'axe Y quand `scale_mode: manual`.                                                                                                                                                    |
| `scale_preference` | `"auto"` \| `"primary"` \| `"secondary"` | `"auto"` | Axe Y préféré, y compris les changements runtime capturés lors de l'export de carte.                                                                  |
| `line_mode`   | `"stair"` \| `"line"` \| `"column"` | _(global)_ | Surcharge du mode de rendu pour cette série.                                                                                                                                                      |
| `line_width`  | `number` \| `string`                | _(global)_ | Surcharge de l'épaisseur de trait pour cette série.                                                                                                                                               |
| `show_points` | `boolean`                           | `false`    | Affiche les marqueurs de points pour les séries numériques ou booléennes en mode `line`/`stair`.                                                                                                  |
| `point_radius` | `number`                           | `2.5`      | Rayon des marqueurs, borné entre `1` et `8`. Modifie leur taille, pas leur nombre ni leur espacement.                                                                                             |
| `forced`      | `boolean`                           | `false`    | Conserver cette série même quand le sélecteur d'entités supprime toutes les sélections utilisateur.                                                                                               |

Les marqueurs réutilisent les points de courbe conservés par le downsampling d'affichage existant :
leur activation ne demande ni ne conserve de données historiques Home Assistant supplémentaires.
Les points ajoutés uniquement pour interpoler ou prolonger les bornes de la plage visible ne sont
pas marqués.

---

## Mise en page & dimensions

La carte inline (`custom:a-better-history-card`) est dimensionnée par la grille Lovelace.
Utilisez le panneau **Mise en page** dans l'éditeur visuel pour contrôler l'empreinte de la carte :

- **Colonnes** — nombre de colonnes de grille occupées par la carte (1–12).
- **Lignes** — nombre de lignes de grille. Plus il y a de lignes, plus le graphique est haut. Par défaut, la hauteur est automatique (hauteur de carte standard de Home Assistant).

Ces valeurs sont stockées dans la clé de configuration `grid_options`, écrite automatiquement par Home Assistant.

```yaml
grid_options:
  columns: 12
  rows: 6
```

> **Conseil :** Le graphique remplit son élément hôte. Une valeur `rows` plus grande donne plus d'espace
> vertical au graphique d'historique. Aucune contrainte de hauteur minimale n'est imposée par la carte
> elle-même, donc n'importe quel nombre de lignes fonctionne.

---

## Dépendances

Cette carte embarque le composant web
[`@kipk/ha-better-history`](https://www.npmjs.com/package/@kipk/ha-better-history).
Vous n'avez pas besoin de l'installer séparément — il est inclus dans le bundle de la carte.
