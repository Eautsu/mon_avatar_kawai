# Mon avatar kawaï – suite de langues vivantes (cycle 2)

> 🧪 **Version bêta** – la suite est utilisée en classe et fonctionne, mais elle évolue encore. Les retours, idées et signalements de bugs sont les bienvenus (onglet *Issues* / tickets du dépôt).

Des outils libres, gratuits, **sans compte, sans publicité et sans envoi de données**, pour apprendre à se présenter dans une langue vivante au cycle 2, en **anglais, allemand, espagnol, italien ou français** :

- *What's your name?* · *Wie heißt du?* · *¿Cómo te llamas?* · *Come ti chiami?* · *Comment tu t'appelles ?*
- l'âge, les frères et sœurs, la couleur préférée, l'animal, les loisirs, la matière préférée.

Les élèves répondent **avec des images** et **à l'oral** : aucune phrase de la langue apprise n'est écrite à l'écran, la voix de l'ordinateur lit les mots et les questions. Les élèves se représentent par un **avatar** et non par une photo. La suite a été pensée pour une correspondance avec une classe étrangère.

Auteur : **Eautsu**.

---

## Langues

| Langue apprise | Questions et réponses | What's missing? | I have… Who has…? | Shuffle | Générateur |
|---|---|---|---|---|---|
| anglais (*English*) | ✔ | ✔ | ✔ *I have… Who has…?* | ✔ | ✔ |
| allemand (*Deutsch*) | ✔ | ✔ | ✔ *Ich habe… Wer hat…?* | ✔ | ✔ |
| espagnol (*Español*) | ✔ | ✔ | ✔ *Yo tengo… ¿Quién tiene…?* | ✔ | ✔ |
| italien (*Italiano*) | ✔ | ✔ | ✔ *Io ho… Chi ha…?* | ✔ | ✔ |
| français (*Français*) | ✔ | ✔ | ✔ *J'ai… Qui a… ?* | ✔ | ✔ |

- **Choisir la langue** : Espace enseignant → 🌍 Langue apprise. Le choix vaut pour toutes les activités de l'ordinateur (élèves compris). On peut aussi l'imposer dans l'adresse : `index.html?langue=de` (`en`, `de`, `es`, `it`, `fr`).
- Les **images, les avatars et les cartes** sont les mêmes pour toutes les langues ; seuls les mots, les phrases et la voix changent.
- L'**interface** (boutons, consignes) reste en français.
- **La voix** dépend de l'ordinateur : il faut que la langue choisie soit installée (paramètres de langue du système). Un message prévient si aucune voix de cette langue n'est trouvée.
- Le **français langue apprise** permet par exemple à une classe correspondante étrangère d'utiliser la suite.
- Les jeux du générateur What's missing? ont leur propre langue (choix « Langue du jeu ») ; un jeu n'est proposé dans Shuffle et I have… Who has…? que dans sa langue.

### 🌐 D'autres langues à la demande

D'autres langues peuvent être ajoutées sur demande (portugais, arabe, chinois, langues régionales…) : ouvrez un ticket en indiquant la langue souhaitée. Toutes les phrases d'une langue sont regroupées dans un seul fichier, `commun/langues.js` ; une nouvelle langue demande une traduction **relue par une personne qui parle couramment la langue**, puis quelques essais avec la voix de l'ordinateur.

## Démarrer

Ouvrir `index.html`, puis choisir l'**espace élève** ou l'**espace enseignant**.
Rien à installer : un navigateur récent suffit (Chrome, Edge, Firefox, Safari), sur ordinateur ou au TNI.

## Les outils

| Page | Pour qui | Rôle |
| --- | --- | --- |
| `index.html` | tous | Accueil : espace élève ou espace enseignant |
| `eleve.html` | élèves | Accès aux activités des élèves |
| `prof.html` | enseignant | Accès aux générateurs, aux outils de classe et à « Imprimer en un clic » |
| `avatar.html` | les deux | **Mon avatar kawaï** : créer son avatar, sa carte d'identité en images, ajouter sa voix (fichier son ou micro) ; rassembler la classe, présenter, exporter / importer |
| `cartes.html` | enseignant | **Cartes d'identité** en images : éditeur, PDF couleur ou noir et blanc, **bingo**, images personnelles |
| `whats-missing.html` | les deux | **What's missing?** : 12 jeux prêts (dont la météo) et vos propres jeux, au TNI |
| `generateur_whats_missing.html` | enseignant | Créer ses propres jeux What's missing? |
| `questions.html` | les deux | **Les questions** : je me présente, j'écoute et je trouve, je pose la question, dans la langue choisie |
| `shuffle.html` | les deux | **Shuffle** : jeu de cartes où deux cartes ont toujours une seule image en commun ; PDF et partie au TNI |
| `ihave.html` | les deux | **I have… Who has…?** (dominos) : cartes en chaîne, PDF, chaîne à suivre au TNI avec chrono |

Shuffle et I have… Who has…? utilisent les images des cartes d'identité, la météo, les avatars de la classe et vos jeux What's missing?.

## Les données des élèves (RGPD)

- **Tout reste dans le navigateur de l'ordinateur utilisé** (stockage local) : avatars, cartes, images, sons. Rien n'est envoyé sur internet.
- Pour passer d'un poste à l'autre : 📤 **Exporter** / 📥 **Importer** un fichier.
- Les élèves n'écrivent que leur **prénom**, et se représentent par un **avatar**.
- ⚠️ Les fichiers exportés qui contiennent des **voix d'enfants** ne doivent pas être déposés dans un dépôt public. Pour les envoyer à une classe correspondante, il faut l'**autorisation des familles**.

## ⚠️ Droits de diffusion des images

Avant de **publier** la suite (GitHub, La Forge, site d'école) ou de **partager** des fichiers, vérifiez que vous avez le droit de diffuser chaque image.

- **Dessins de la suite** (avatars, pictogrammes, météo) : créés pour la suite, ils sont couverts par la licence ci-dessous.
- **Dans ce dépôt, toutes les images sont des dessins créés pour la suite**, y compris celles des jeux What's missing? fournis. Aucune image de tiers n'est intégrée.
- **Images que vous ajoutez** (🖼️ Mes images, dossier `images/`, jeux importés ou créés avec le générateur) : elles **ne sont pas couvertes** par la licence de la suite. Chacune garde les droits de son auteur.
  - Une image trouvée sur internet n'est **pas libre de droits** par défaut, même gratuite ou sans mention.
  - Pour une diffusion publique, utilisez des images **dont la licence autorise la réutilisation** (domaine public, licences Creative Commons compatibles, banques d'images libres), vos propres dessins, ou des images générées dont vous détenez les droits. Respectez les conditions de chaque licence (citer l'auteur, pas d'usage commercial…).
  - Notez la **source et la licence** de chaque image reprise, par exemple dans un fichier `images/CREDITS.txt`.
  - En cas de doute, **retirez l'image** ou remplacez-la par un dessin de la suite (↺ dans 🖼️ Mes images).
- **Usage en classe seulement** : une image utilisée uniquement en classe ne pose pas les mêmes questions qu'une image mise en ligne. La publication change la situation.
- **Images et voix des élèves** : pas de photo d'élève dans la suite (les avatars sont faits pour ça). Les **voix enregistrées**, les dessins et tout ce qui permet de reconnaître un enfant ne sont diffusés qu'avec l'**autorisation écrite des représentants légaux**, et jamais dans un dépôt public.

## En ligne ou hors ligne

| | En ligne (GitHub Pages, La Forge) | Ouverte par double-clic (`file://`) |
|---|---|---|
| Toutes les pages, images de la suite, voix | ✔ | ✔ |
| Dossier `images/` | ✔ | ✘ — utiliser 🖼️ Mes images (Cartes d'identité) |
| Jeux de `whats-missing/` (`jeux.json`) | ✔ | ✘ — utiliser 📥 Importer un jeu |
| Jeu du générateur en mode « dossier » (`images/`, `audio/` à côté) | ✔ | ✘ — choisir « images intégrées » |

La voix dépend de l'ordinateur. Si aucune voix de la langue choisie n'est installée, un message le signale : il faut alors ajouter cette langue dans les paramètres du système.

## Personnaliser

### Remplacer une image

- **Sur un ordinateur** : Cartes d'identité → 🖼️ Mes images (une image par réponse, ou plusieurs d'un coup). L'image remplace celle de la suite **partout** sur cet ordinateur.
- **Pour tout le monde (en ligne)** : déposer l'image dans `images/` sous le nom `question-réponse`, par exemple `age-7.png`, `brothers-2.png`, `sisters-0.png`, `favColor-vert.png`, `pet-chat.png`, `hobbies-foot.png`, `subject-maths.png` (png, jpg, jpeg, webp ou svg).

### Ajouter un jeu What's missing?

- **Sur un ordinateur** : What's missing? → 📥 Importer un jeu.
- **Pour tout le monde (en ligne)** :
  1. déposer le fichier `whats-missing-….html` (et ses dossiers `images/`, `audio/` s'il en a) dans `whats-missing/` ;
  2. ajouter une ligne dans `whats-missing/jeux.json`, par exemple :

```json
[
  { "titre": "Pets", "fichier": "whats-missing-pets.html", "icone": "🐶" }
]
```

## Organisation des fichiers

- `commun/` : code partagé : **langues apprises** (`langues.js`), dessins des avatars et des pictogrammes (`avatar-svg.js`), images intégrées (`images-suite.js`), météo (`meteo.js`), stockage (`stockage.js`), voix et données anglaises (`suite.js`), modèle des jeux What's missing? (`wm-template.js`).
- `images/` : facultatif, pour remplacer une image de la suite.
- `whats-missing/` : vos jeux créés avec le générateur, listés dans `jeux.json`.

## Version bêta : limites connues

- Les données sont propres à chaque **navigateur** : vider l'historique ou changer de navigateur les efface. Pensez à exporter régulièrement.
- Le **micro** demande une autorisation du navigateur et ne fonctionne pas partout (certains postes d'école le bloquent) ; on peut toujours associer un fichier son.
- Les réponses proposées (animaux, loisirs, matières…) sont fixes pour l'instant ; ajouter une nouvelle réponse demande de modifier le code.
- Les fichiers exportés avec beaucoup de sons ou de photos peuvent être lourds (un avertissement s'affiche au-delà de 15 Mo).

## Version bêta : traductions

Les phrases en allemand, espagnol, italien et français ont été rédigées avec soin mais **restent à faire relire** par des enseignants de ces langues. Une tournure à corriger ? Signalez-la par un ticket (langue, activité, phrase entendue, phrase attendue).

## Retours

Un bug, une idée, une réponse à ajouter ? Ouvrez un ticket (*Issues*) en décrivant la page concernée, le navigateur utilisé et ce qui s'est passé.

## Licence

© Eautsu – [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr) : partage et adaptation autorisés, en citant l'auteur, sans usage commercial et sous la même licence.

Cette licence couvre le **code** et les **dessins créés pour la suite**. Elle ne s'applique pas aux images de tiers ajoutées, qui restent soumises à leurs propres droits (voir « Droits de diffusion des images »).
