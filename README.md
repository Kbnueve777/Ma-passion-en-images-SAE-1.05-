# Ma-passion-en-images-SAE-1.05-

Ce site web est protéger par une licence GPL-3.0 license, toutes utilisations et/ou modifications de ce site devrons figurer sous la même licence.
Les images utiliséss sont des images libres de droits sous licences Pixabay et Pexels, voir section Mention légal pour plus de d'informations et de renseignement concernant leurs utilisations.

Lien vers le site : https://chretien.projetsmmichamps.fr/SAE105/

Pour mettre notre page sur le serveur 02switch à l'aide de filezilla: 
On ouvre filezilla, on va dans ouvrir le gestionnaires des sites. On crée un nouveau site avec comme paramètres :
   - Protocole : FTP
   - Hôte : ftp.login.projetsmmichamps.fr (On remplace le login par ce qui nous a été donné)
   - Chiffrement : Connexion TLS si disponible
   - Utilisateur et mot de passe on met ce qui nous ont été donné
On lance la connexion.

On va dans les dossiers de "site Distant" et dans le dossier public_html.
On glisse notre dossier SAE 1.05 avec le index.html, le .css, le .js et le dossier img avec nos images.
On crée un fichier dans notre dossier SAE 1.05  que l'on nomme .htaccess. On fait un clic droit dessuer et on fait "Afficher/Éditer".
On va mettre dedans "Options -Indexes" et enregister et fermer. Ça nous permet de protéger nos fichiers et à empêcher que quelqu’un voie ce qu’il y a dans nos dossiers.
Puis on met notre url "http://login.projetsmmichamps.fr/sae105"

XAMPP: 

On ouvre le panneau de contrôle XAMPP, puis on lance le module Apache.
Ensuite, on copie/colle le dossier où se situe le site et on se rends dans le dossier XAMPP que nous avons téléchargé sur l’un de nos disques durs.

Une fois dans le dossier XAMPP, on se rends dans le dossier htdocs, puis on colle le site à l’intérieur.

Enfin, on ouvre un navigateur et on entre l’URL suivante :
http://localhost/nom_de_ton_dossier/

GITHUB:

Pour Mac, installer Xcode. Une fois installer, on ouvre le Terminal et on verifie la bonne installation de git avec la commande git --version.

Ensuite nous allons indiquer au terminal qu'on se rend dans le dossier htdocs qui contiendra la version local de notre dépot avec la commande "cd /Applications/XAMPP/htdocs".

Nous récupérons l'adresse du dépot à cloner qui est trouvable sur notre dépot Github, puis nous allons "git clone *adresse dépot*" avec l'adresse du dépot que nous aurons récupéré.

Par la suite, on entre la commande git commit -m "✨ Ajout du site Ta passion en images" puis on entre la commande "git push" pour l'envoyer sur Github.

Il faut ensuite réaliser ses différentes étapes dans les paramètres du dépot pour activer GitHub Pages:
1.Settings/Pages
2.Source : Branch : main Folder : / (root)
3.Save

Pour finir on affiche le lien GitHub Pages sur le dépôt:
1.Page principale du dépôt
2.Clique sur l'engrenage (About)
3.Coche Use your GitHub Pages website
4.Save


