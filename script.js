document.addEventListener('DOMContentLoaded', () => {

  // On declare les foncions pour les popups du formulaire

  function openSucces() { document.querySelector('.overlay-succes').classList.add('active-popup'); document.body.classList.add('no-scroll'); }
  function openError() { document.querySelector('.overlay-error').classList.add('active-popup'); document.body.classList.add('no-scroll'); }
  // On declare les foncions pour les popups du formualaire
  function openPopup() { document.querySelector('.overlay-pop').classList.add('active-popup'); document.body.classList.add('no-scroll'); }
  function openBo2() {
    document.querySelector('.overlay-bo2').classList.add('active-popup')
    document.body.classList.add('no-scroll');
  }

  function openElden() {
    document.querySelector('.overlay-eldenring').classList.add('active-popup')
    document.body.classList.add('no-scroll');
  }

  function opendarkS() {
    document.querySelector('.overlay-ds').classList.add('active-popup')
    document.body.classList.add('no-scroll');
  }


  // Fermeture des popups
  document.querySelectorAll('.close').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      btn.closest('.overlay-popup, .popup-form').classList.remove('active-popup');
      document.body.classList.remove('no-scroll');
    });
  });

  document.querySelectorAll('.overlay-popup, .popup-form').forEach(overlay => {
    overlay.addEventListener('click', () => {
      overlay.classList.remove('active-popup');
      document.body.classList.remove('no-scroll');
    });
  });
  // Évite de fermer la page quand on clique sur la popup
  document.querySelectorAll('.content-popup, .content-popup-form').forEach(content => {
    content.addEventListener('click', e => e.stopPropagation());
  });

  // Je vais crée des variables pour sélectionner les balises de saisies
  const champNom = document.querySelector("#nom");
  const champPrenom = document.querySelector("#prenom");
  const champEmail = document.querySelector("#email");
  const champLien = document.querySelector("#lien");
  const champCommentaire = document.querySelector("#commentaire");
  const btnEnvoyer = document.querySelector("#btnEnvoyer");
  //Ça permet de pouvoir les appelers dans le html avec un onclick qui va permettre d'afficher les éléments au moment du clique 
  window.openPopup = openPopup
  window.openBo2 = openBo2
  window.openElden = openElden
  window.opendarkS = opendarkS
  //Permet de refuser si les caractères ne correspondent pas à une adresse mail
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // On clique sur le bouton envoyer la fonction e se lance 
  btnEnvoyer.addEventListener("click", function (e) {
    e.preventDefault();

    // Effacer erreurs
    document.querySelectorAll('.error-message').forEach(e => e.textContent = '');
    // On définit des variables avec la valeur qui sera taper par l'utilisateur du site web
    const nomValeur = champNom.value.trim();
    const prenomValeur = champPrenom.value.trim();
    const emailValeur = champEmail.value.trim();
    const lienValeur = champLien.value.trim();
    const commentaireValeur = champCommentaire.value.trim();

    let erreur = false;
    // Ici ça nous permet de regarder si il y a pas des champs manquant et si c'est le cas d'ajouter du texte dans une balise span pour que l'utilisateur est connaissance de ses erreurs
    if (!nomValeur) { document.querySelector("#nom-error").textContent = "Le nom est obligatoire"; erreur = true; }
    if (!prenomValeur) { document.querySelector("#prenom-error").textContent = "Le prénom est obligatoire"; erreur = true; }
    if (!emailValeur) { document.querySelector("#email-error").textContent = "L'email est obligatoire"; erreur = true; }
    else if (!isValidEmail(emailValeur)) { document.querySelector("#email-error").textContent = "Format d'email incorrect"; erreur = true; }
    if (!lienValeur) { document.querySelector("#lien-error").textContent = "Le lien est obligatoire"; erreur = true; }

    if (erreur) return; // stoppe l'envoi si erreurs

    // Construction du message qui sera coder pour être mit dans le lien et envoyé
    const message = encodeURIComponent(`Nom: ${nomValeur} / Prénom: ${prenomValeur} / Email: ${emailValeur} / Lien: ${lienValeur} / Commentaire: ${commentaireValeur}`);
    const emailEncode = encodeURIComponent(emailValeur);
    const urlAPI = `https://gambette.butmmi.o2switch.site/api.php?login=yogan.chretien&email=${emailEncode}&message=${message}&format=json`;
    // on reçoit la requête de l'API
    fetch(urlAPI)
      .then(response => response.json()) // On convertit la réponse du serv 
      .then(data => {
        if (data.status === "success") { // On vérifie si le serveur renvoie un statut succès
          openSucces();
          const popupContentSucces = document.querySelector('.overlay-succes .content-popup-form');
          popupContentSucces.classList.add('succesA', 'succesB'); // Si c'est le cas du coup on ouvre la popup et change les couleurs de contour 
        } else {
          openError();
          const popupContentError = document.querySelector('.overlay-error .content-popup-form');
          popupContentError.classList.add('errorA', 'errorB');//Sinon on ouvrer la popup erreur et change les couleurs de contour 
        }
      })
      .catch(error => {
        console.error(error);
        openError();  //Si une survient lors de la requête ou du traitement, on l'affiche dans la console, et on affiche la popup error
      });


  });

});
