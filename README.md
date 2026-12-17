# ByeBye Beaurains

PWA de suivi de la vente de la maison de Jenn à Beaurains, pour Nicolas et Jenn.
Lit en direct le tableau Google partagé (comparables et ventes DVF), simulateur
« si on vend à X, il reste Y en juillet », fiche maison, calendrier, documents.

Version 7, 17 décembre 2026 : renommée « ByeBye Beaurains » (nom choisi par Nicolas), URL et données locales inchangées.
Version 6, 17 décembre 2026. Corrections des audits Claude, Gemini et ChatGPT :
montants privés retirés du code public (chargement une fois par téléphone via
un lien privé à fragment, jamais commité), notifications sans doublon,
synchronisation qui ne perd jamais les dernières bonnes données, prix affiché
aux acheteurs séparé du prix simulé, photos des comparables en fichiers
séparés sous `photos/` (WebP encapsulé en SVG, le connecteur GitHub ne
poussant que du texte UTF-8), graphique lisible, carte chargée à la demande,
bouton Retour Android, accessibilité.

Onglet « Mon annonce » : rédaction immobilière dynamique — annonce complète
Leboncoin/PAP, version courte SeLoger/Bien'ici, version réseaux sociaux,
titres alternatifs et réponses aux acheteurs, régénérés selon le prix affiché
aux acheteurs, le ton choisi et les données live du tableau. Rien n'est
inventé : DPE et infos non confirmées restent « à confirmer », et les textes
signalent ce qui doit être complété avant publication (DPE, coûts d'énergie,
mention Géorisques).

Identité visuelle : petite maison crème, toit terracotta et arbre sauge sur
dégradé violet — icon.svg (source), icon-192.png / icon-512.png (any +
maskable), badge-96.png monochrome pour les notifications Android.
