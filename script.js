// ============================================================
// script.js - Mini Projet JavaScript
// Réalisé par : [ROKIA AIT BOURGH]
// Filière : Développement Digital - OFPPT
// ============================================================

// ============================================================
// 1. CONSTANTES DE STOCKAGE
// ============================================================

// Clé pour stocker tous les utilisateurs dans localStorage
const STORAGE_KEY = 'utilisateurs';

// Clé pour stocker l'utilisateur connecté dans sessionStorage
const SESSION_KEY = 'utilisateurConnecte';

// ============================================================
// 2. FONCTIONS DE GESTION DU STOCKAGE
// ============================================================

/**
 * Récupère la liste de tous les utilisateurs depuis localStorage
 * @returns {Array} - Tableau des utilisateurs
 */
function getUtilisateurs() {
    try {
        const donnees = localStorage.getItem(STORAGE_KEY);
        return donnees ? JSON.parse(donnees) : [];
    } catch (erreur) {
        console.error('Erreur lors de la lecture du localStorage :', erreur);
        return [];
    }
}

/**
 * Sauvegarde la liste des utilisateurs dans localStorage
 * @param {Array} utilisateurs - Tableau des utilisateurs à sauvegarder
 */
function sauvegarderUtilisateurs(utilisateurs) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(utilisateurs));
}

/**
 * Récupère l'utilisateur actuellement connecté depuis sessionStorage
 * @returns {Object|null} - L'utilisateur connecté ou null
 */
function getUtilisateurConnecte() {
    try {
        const donnees = sessionStorage.getItem(SESSION_KEY);
        return donnees ? JSON.parse(donnees) : null;
    } catch (erreur) {
        console.error('Erreur lors de la lecture du sessionStorage :', erreur);
        return null;
    }
}

/**
 * Sauvegarde l'utilisateur connecté dans sessionStorage
 * @param {Object} utilisateur - L'utilisateur à connecter
 */
function setUtilisateurConnecte(utilisateur) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(utilisateur));
}

/**
 * Déconnecte l'utilisateur en supprimant ses données de sessionStorage
 */
function deconnecterUtilisateur() {
    sessionStorage.removeItem(SESSION_KEY);
}

// ============================================================
// 3. INITIALISATION - CRÉATION D'UN UTILISATEUR PAR DÉFAUT
// ============================================================

/**
 * Crée un utilisateur administrateur par défaut si aucun utilisateur n'existe
 * Cela permet d'avoir un compte de test dès le premier lancement
 */
(function initialiserUtilisateurParDefaut() {
    const utilisateurs = getUtilisateurs();
    
    // Si aucun utilisateur n'est enregistré, on crée un compte admin
    if (utilisateurs.length === 0) {
        const utilisateurParDefaut = {
            id: Date.now(),
            nom: 'Admin',
            prenom: 'Système',
            nomUtilisateur: 'admin',
            motDePasse: 'Admin123!',
            couleurFond: '#1a365d' // Bleu foncé par défaut
        };
        
        utilisateurs.push(utilisateurParDefaut);
        sauvegarderUtilisateurs(utilisateurs);
        
        console.log('✅ Utilisateur par défaut créé avec succès !');
        console.log('   👤 Nom d\'utilisateur : admin');
        console.log('   🔑 Mot de passe : Admin123!');
    }
})();

// ============================================================
// 4. GESTION DE LA NAVIGATION
// ============================================================

/**
 * Met à jour les boutons de navigation en fonction de l'état de connexion
 * Si l'utilisateur est connecté : affiche les boutons de l'application
 * Sinon : affiche les boutons de connexion/inscription
 */
function mettreAJourNavigation() {
    const conteneurNav = document.getElementById('navLinks');
    const utilisateurConnecte = getUtilisateurConnecte();
    const estConnecte = utilisateurConnecte !== null;

    let boutons = [];

    if (estConnecte) {
        // Menu pour utilisateur connecté
        boutons = [
            { label: '🏠 Accueil', action: 'accueil' },
            { label: '👤 Mon Profil', action: 'profil' },
            { label: '📋 Utilisateurs', action: 'listeUtilisateurs' },
            { label: '🎨 Changer Couleur', action: 'couleur' },
            { label: '🚪 Déconnexion', action: 'deconnexion' }
        ];
    } else {
        // Menu pour utilisateur non connecté
        boutons = [
            { label: '🔑 Connexion', action: 'connexion' },
            { label: '📝 Créer un compte', action: 'inscription' }
        ];
    }

    // Générer les boutons HTML
    conteneurNav.innerHTML = boutons.map(btn =>
        `<button data-action="${btn.action}">${btn.label}</button>`
    ).join('');

    // Ajouter les écouteurs d'événements sur chaque bouton
    conteneurNav.querySelectorAll('button').forEach(bouton => {
        bouton.addEventListener('click', function() {
            gererNavigation(this.dataset.action);
        });
    });
}

/**
 * Gère la navigation entre les différentes pages de l'application
 * @param {string} action - L'action à exécuter
 */
function gererNavigation(action) {
    const utilisateurConnecte = getUtilisateurConnecte();

    switch (action) {
        // Page de connexion
        case 'connexion':
            if (utilisateurConnecte) {
                afficherMessage('Vous êtes déjà connecté !', 'info');
                afficherAccueil();
            } else {
                afficherConnexion();
            }
            break;

        // Page d'inscription
        case 'inscription':
            if (utilisateurConnecte) {
                afficherMessage('Vous êtes déjà connecté. Déconnectez-vous pour créer un nouveau compte.', 'info');
                afficherAccueil();
            } else {
                afficherInscription();
            }
            break;

        // Page d'accueil
        case 'accueil':
            afficherAccueil();
            break;

        // Page profil
        case 'profil':
            if (utilisateurConnecte) {
                afficherProfil();
            } else {
                afficherMessage('Veuillez vous connecter pour voir votre profil.', 'erreur');
                afficherConnexion();
            }
            break;

        // Page liste des utilisateurs
        case 'listeUtilisateurs':
            if (utilisateurConnecte) {
                afficherListeUtilisateurs();
            } else {
                afficherMessage('Veuillez vous connecter pour voir la liste des utilisateurs.', 'erreur');
                afficherConnexion();
            }
            break;

        // Page changement de couleur
        case 'couleur':
            if (utilisateurConnecte) {
                afficherChangeurCouleur();
            } else {
                afficherMessage('Veuillez vous connecter pour changer la couleur.', 'erreur');
                afficherConnexion();
            }
            break;

        // Déconnexion
        case 'deconnexion':
            deconnecterUtilisateur();
            mettreAJourNavigation();
            afficherMessage('✅ Vous êtes déconnecté avec succès !', 'succes');
            afficherConnexion();
            break;

        // Par défaut : afficher l'accueil
        default:
            afficherAccueil();
    }
}

// ============================================================
// 5. FONCTIONS D'AFFICHAGE DES PAGES
// ============================================================

// ----- 5.1 Page d'Accueil -----

/**
 * Affiche la page d'accueil avec un message de bienvenue
 * Si l'utilisateur est connecté, affiche son nom et prénom
 */
function afficherAccueil() {
    const contenu = document.getElementById('content');
    const utilisateurConnecte = getUtilisateurConnecte();

    // Message de bienvenue personnalisé
    const messageBienvenue = utilisateurConnecte
        ? `Bienvenue ${utilisateurConnecte.prenom} ${utilisateurConnecte.nom} !`
        : 'Bienvenue sur le Mini Projet JavaScript';

    contenu.innerHTML = `
        <h1>🏠 Page d'Accueil</h1>
        
        <div style="font-size:1.3rem; margin: 25px 0; padding: 20px; background: #f7fafc; border-radius: 12px;">
            <p style="font-size: 1.5rem; color: #1a365d;">${messageBienvenue}</p>
            <p style="color: #4a5568; margin-top: 10px;">
                Ce projet utilise <strong>HTML, CSS et JavaScript pur</strong> avec 
                <strong>localStorage</strong> et <strong>sessionStorage</strong>.
            </p>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-top: 30px;">
            <div style="background: #ebf4ff; padding: 20px; border-radius: 12px; text-align: center;">
                <h3 style="color: #2b6cb0;">📦 localStorage</h3>
                <p style="color: #4a5568; font-size: 0.95rem;">Stockage persistant des utilisateurs</p>
            </div>
            <div style="background: #ebf4ff; padding: 20px; border-radius: 12px; text-align: center;">
                <h3 style="color: #2b6cb0;">🔐 sessionStorage</h3>
                <p style="color: #4a5568; font-size: 0.95rem;">Stockage de la session utilisateur</p>
            </div>
            <div style="background: #ebf4ff; padding: 20px; border-radius: 12px; text-align: center;">
                <h3 style="color: #2b6cb0;">🎨 Personnalisation</h3>
                <p style="color: #4a5568; font-size: 0.95rem;">Changez la couleur de fond de la page</p>
            </div>
        </div>
    `;

    // Appliquer la couleur de fond sauvegardée
    if (utilisateurConnecte && utilisateurConnecte.couleurFond) {
        document.body.style.backgroundColor = utilisateurConnecte.couleurFond;
    }
}

// ----- 5.2 Page de Connexion -----

/**
 * Affiche le formulaire de connexion
 * Permet à l'utilisateur de se connecter avec son nom d'utilisateur et mot de passe
 */
function afficherConnexion() {
    const contenu = document.getElementById('content');

    contenu.innerHTML = `
        <h1>🔑 Connexion</h1>
        
        <form id="formulaireConnexion" style="max-width: 400px; margin-top: 25px;">
            <div class="form-group">
                <label for="champNomUtilisateur">Nom d'utilisateur</label>
                <input type="text" id="champNomUtilisateur" placeholder="Entrez votre nom d'utilisateur" required>
            </div>
            
            <div class="form-group">
                <label for="champMotDePasse">Mot de passe</label>
                <input type="password" id="champMotDePasse" placeholder="Entrez votre mot de passe" required>
            </div>
            
            <button type="submit" class="btn btn-primary" style="width: 100%;">Se connecter</button>
        </form>
        
        <div id="messageConnexion" style="margin-top: 15px;"></div>
        
        <p style="margin-top: 20px; color: #718096; font-size: 0.9rem;">
            <strong>Compte par défaut :</strong> admin / Admin123!
        </p>
    `;

    // Gestion de la soumission du formulaire de connexion
    document.getElementById('formulaireConnexion').addEventListener('submit', function(e) {
        e.preventDefault();

        const nomUtilisateur = document.getElementById('champNomUtilisateur').value.trim();
        const motDePasse = document.getElementById('champMotDePasse').value.trim();

        // Vérification des champs obligatoires
        if (!nomUtilisateur || !motDePasse) {
            afficherMessageDans('messageConnexion', '⚠️ Tous les champs sont obligatoires.', 'erreur');
            return;
        }

        // Recherche de l'utilisateur dans localStorage
        const utilisateurs = getUtilisateurs();
        const utilisateurTrouve = utilisateurs.find(u =>
            u.nomUtilisateur === nomUtilisateur && u.motDePasse === motDePasse
        );

        if (utilisateurTrouve) {
            // Connexion réussie
            setUtilisateurConnecte(utilisateurTrouve);
            mettreAJourNavigation();
            afficherMessageDans('messageConnexion', '✅ Connexion réussie !', 'succes');

            // Redirection vers la page d'accueil après un court délai
            setTimeout(() => {
                afficherAccueil();
            }, 1000);
        } else {
            // Échec de la connexion
            afficherMessageDans('messageConnexion', '❌ Nom d\'utilisateur ou mot de passe incorrect.', 'erreur');
        }
    });
}

// ----- 5.3 Page d'Inscription -----

/**
 * Affiche le formulaire d'inscription
 * Permet de créer un nouveau compte utilisateur
 */
function afficherInscription() {
    const contenu = document.getElementById('content');

    contenu.innerHTML = `
        <h1>📝 Créer un compte</h1>
        
        <form id="formulaireInscription" style="max-width: 500px; margin-top: 25px;">
            <div class="form-row">
                <div class="form-group">
                    <label for="champNom">Nom</label>
                    <input type="text" id="champNom" placeholder="Votre nom" required>
                </div>
                <div class="form-group">
                    <label for="champPrenom">Prénom</label>
                    <input type="text" id="champPrenom" placeholder="Votre prénom" required>
                </div>
            </div>
            
            <div class="form-group">
                <label for="champNomUtilisateurInscription">Nom d'utilisateur</label>
                <input type="text" id="champNomUtilisateurInscription" placeholder="Choisissez un nom d'utilisateur" required>
            </div>
            
            <div class="form-group">
                <label for="champMotDePasseInscription">Mot de passe</label>
                <input type="password" id="champMotDePasseInscription" placeholder="Minimum 8 caractères" required>
                <small style="color: #718096; font-size: 0.8rem;">
                    Doit contenir : majuscule, minuscule, chiffre et caractère spécial
                </small>
            </div>
            
            <div class="form-group">
                <label for="champConfirmationMotDePasse">Confirmer le mot de passe</label>
                <input type="password" id="champConfirmationMotDePasse" placeholder="Confirmez votre mot de passe" required>
            </div>
            
            <button type="submit" class="btn btn-success" style="width: 100%;">Créer le compte</button>
        </form>
        
        <div id="messageInscription" style="margin-top: 15px;"></div>
    `;

    // Gestion de la soumission du formulaire d'inscription
    document.getElementById('formulaireInscription').addEventListener('submit', function(e) {
        e.preventDefault();

        const nom = document.getElementById('champNom').value.trim();
        const prenom = document.getElementById('champPrenom').value.trim();
        const nomUtilisateur = document.getElementById('champNomUtilisateurInscription').value.trim();
        const motDePasse = document.getElementById('champMotDePasseInscription').value.trim();
        const confirmationMotDePasse = document.getElementById('champConfirmationMotDePasse').value.trim();

        // Vérification des champs obligatoires
        if (!nom || !prenom || !nomUtilisateur || !motDePasse || !confirmationMotDePasse) {
            afficherMessageDans('messageInscription', '⚠️ Tous les champs sont obligatoires.', 'erreur');
            return;
        }

        // Vérification de la force du mot de passe
        // Critères : 8 caractères, au moins une majuscule, une minuscule, un chiffre et un caractère spécial
        const regexMotDePasse = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;
        if (!regexMotDePasse.test(motDePasse)) {
            afficherMessageDans('messageInscription',
                '🔒 Le mot de passe doit contenir : 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial.',
                'erreur'
            );
            return;
        }

        // Vérification de la confirmation du mot de passe
        if (motDePasse !== confirmationMotDePasse) {
            afficherMessageDans('messageInscription', '❌ Les mots de passe ne correspondent pas.', 'erreur');
            return;
        }

        // Vérification que le nom d'utilisateur n'est pas déjà utilisé
        const utilisateurs = getUtilisateurs();
        if (utilisateurs.some(u => u.nomUtilisateur === nomUtilisateur)) {
            afficherMessageDans('messageInscription', '⚠️ Ce nom d\'utilisateur est déjà pris.', 'erreur');
            return;
        }

        // Création du nouvel utilisateur
        const nouvelUtilisateur = {
            id: Date.now(),
            nom: nom,
            prenom: prenom,
            nomUtilisateur: nomUtilisateur,
            motDePasse: motDePasse,
            couleurFond: '#1a365d' // Couleur par défaut : bleu foncé
        };

        // Sauvegarde dans localStorage
        utilisateurs.push(nouvelUtilisateur);
        sauvegarderUtilisateurs(utilisateurs);

        // Message de succès
        afficherMessageDans('messageInscription', '✅ Compte créé avec succès !', 'succes');

        // Réinitialisation du formulaire
        document.getElementById('formulaireInscription').reset();

        // Redirection vers la page de connexion après 2 secondes
        setTimeout(() => {
            afficherConnexion();
            mettreAJourNavigation();
        }, 2000);
    });
}

// ----- 5.4 Page Profil -----

/**
 * Affiche les informations de l'utilisateur connecté
 * Les données sont lues depuis sessionStorage
 */
function afficherProfil() {
    const utilisateurConnecte = getUtilisateurConnecte();

    // Vérification : si l'utilisateur n'est pas connecté, redirection vers login
    if (!utilisateurConnecte) {
        afficherConnexion();
        return;
    }

    const contenu = document.getElementById('content');

    contenu.innerHTML = `
        <h1>👤 Mon Profil</h1>
        
        <div class="card-profile">
            <p><strong>Nom :</strong> ${utilisateurConnecte.nom}</p>
            <p><strong>Prénom :</strong> ${utilisateurConnecte.prenom}</p>
            <p><strong>Nom d'utilisateur :</strong> ${utilisateurConnecte.nomUtilisateur}</p>
            <p><strong>Couleur de fond :</strong> 
                <span style="display: inline-block; width: 30px; height: 30px; background: ${utilisateurConnecte.couleurFond}; border-radius: 6px; vertical-align: middle;"></span>
                ${utilisateurConnecte.couleurFond}
            </p>
        </div>
        
        <button class="btn btn-danger" onclick="gererNavigation('deconnexion')" style="margin-top: 20px;">
            Se déconnecter
        </button>
    `;

    // Appliquer la couleur de fond
    if (utilisateurConnecte.couleurFond) {
        document.body.style.backgroundColor = utilisateurConnecte.couleurFond;
    }
}

// ----- 5.5 Page Liste des Utilisateurs -----

/**
 * Affiche la liste de tous les utilisateurs enregistrés dans un tableau HTML
 * L'utilisateur doit être connecté pour accéder à cette page
 */
function afficherListeUtilisateurs() {
    const utilisateurConnecte = getUtilisateurConnecte();

    if (!utilisateurConnecte) {
        afficherConnexion();
        return;
    }

    const utilisateurs = getUtilisateurs();
    const contenu = document.getElementById('content');

    // Construction des lignes du tableau
    let lignesTableau = utilisateurs.map((utilisateur, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${utilisateur.nom}</td>
            <td>${utilisateur.prenom}</td>
            <td>${utilisateur.nomUtilisateur}</td>
            <td>
                <span style="display: inline-block; width: 24px; height: 24px; background: ${utilisateur.couleurFond || '#1a365d'}; border-radius: 4px;"></span>
            </td>
        </tr>
    `).join('');

    contenu.innerHTML = `
        <h1>📋 Liste des Utilisateurs</h1>
        
        <p style="color: #4a5568; margin-bottom: 15px;">
            ${utilisateurs.length} utilisateur(s) enregistré(s)
        </p>
        
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nom</th>
                        <th>Prénom</th>
                        <th>Nom d'utilisateur</th>
                        <th>Couleur</th>
                    </tr>
                </thead>
                <tbody>
                    ${lignesTableau}
                </tbody>
            </table>
        </div>
    `;
}

// ----- 5.6 Page Changement de Couleur -----

/**
 * Affiche une palette de couleurs permettant à l'utilisateur de changer
 * la couleur de fond de la page. La couleur est sauvegardée dans localStorage
 * et appliquée immédiatement.
 */
function afficherChangeurCouleur() {
    const utilisateurConnecte = getUtilisateurConnecte();

    if (!utilisateurConnecte) {
        afficherConnexion();
        return;
    }

    // Palette de couleurs disponibles
    const couleurs = [
        '#1a365d', '#2b6cb0', '#3182ce', '#63b3ed', // Bleus
        '#38a169', '#48bb78', '#68d391',           // Verts
        '#d69e2e', '#ecc94b', '#f6ad55',           // Jaunes/Oranges
        '#e53e3e', '#fc8181', '#fcb1b1',           // Rouges
        '#9f7aea', '#b794f4', '#d6bcfa',           // Violets
        '#4a5568', '#a0aec0', '#edf2f7'            // Gris
    ];

    const contenu = document.getElementById('content');

    contenu.innerHTML = `
        <h1>🎨 Changer la couleur de fond</h1>
        
        <p style="color: #4a5568; margin-bottom: 20px;">
            Choisissez une couleur pour personnaliser l'arrière-plan de la page :
        </p>
        
        <div class="color-grid" id="grilleCouleurs">
            ${couleurs.map(couleur => `
                <div class="color-option ${couleur === utilisateurConnecte.couleurFond ? 'selected' : ''}" 
                     style="background: ${couleur};" 
                     data-couleur="${couleur}">
                </div>
            `).join('')}
        </div>
        
        <div id="messageCouleur" style="margin-top: 15px;"></div>
        
        <p style="margin-top: 20px; color: #718096; font-size: 0.95rem;">
            Couleur actuelle : 
            <span style="display: inline-block; width: 24px; height: 24px; background: ${utilisateurConnecte.couleurFond}; border-radius: 4px; vertical-align: middle;"></span>
            ${utilisateurConnecte.couleurFond}
        </p>
    `;

    // Gestion du clic sur une couleur
    document.querySelectorAll('.color-option').forEach(element => {
        element.addEventListener('click', function() {
            const nouvelleCouleur = this.dataset.couleur;

            // Récupérer la liste des utilisateurs
            const utilisateurs = getUtilisateurs();

            // Trouver l'utilisateur connecté dans la liste
            const indexUtilisateur = utilisateurs.findIndex(u => u.id === utilisateurConnecte.id);

            if (indexUtilisateur !== -1) {
                // Mettre à jour la couleur dans localStorage
                utilisateurs[indexUtilisateur].couleurFond = nouvelleCouleur;
                sauvegarderUtilisateurs(utilisateurs);

                // Mettre à jour l'utilisateur connecté dans sessionStorage
                const utilisateurMisAJour = { ...utilisateurConnecte, couleurFond: nouvelleCouleur };
                setUtilisateurConnecte(utilisateurMisAJour);

                // Appliquer la couleur à la page
                document.body.style.backgroundColor = nouvelleCouleur;

                // Afficher un message de confirmation
                afficherMessageDans('messageCouleur', '✅ Couleur mise à jour avec succès !', 'succes');

                // Mettre à jour la sélection visuelle
                document.querySelectorAll('.color-option').forEach(el => el.classList.remove('selected'));
                this.classList.add('selected');
            }
        });
    });
}

// ============================================================
// 6. FONCTIONS UTILITAIRES POUR L'AFFICHAGE DES MESSAGES
// ============================================================

/**
 * Affiche un message dans un conteneur spécifique
 * @param {string} idConteneur - L'ID de l'élément HTML qui contiendra le message
 * @param {string} message - Le message à afficher
 * @param {string} type - Le type de message : 'succes', 'erreur', 'info'
 */
function afficherMessageDans(idConteneur, message, type = 'info') {
    const conteneur = document.getElementById(idConteneur);
    if (!conteneur) return;

    // Déterminer la classe CSS en fonction du type de message
    const classe = type === 'succes' ? 'alert-success' :
                   type === 'erreur' ? 'alert-error' : 'alert-info';

    conteneur.innerHTML = `<div class="alert ${classe}">${message}</div>`;

    // Supprimer le message automatiquement après 5 secondes
    setTimeout(() => {
        conteneur.innerHTML = '';
    }, 5000);
}

/**
 * Affiche un message en haut de la zone de contenu
 * @param {string} message - Le message à afficher
 * @param {string} type - Le type de message : 'succes', 'erreur', 'info'
 */
function afficherMessage(message, type = 'info') {
    const contenu = document.getElementById('content');

    // Déterminer la classe CSS en fonction du type de message
    const classe = type === 'succes' ? 'alert-success' :
                   type === 'erreur' ? 'alert-error' : 'alert-info';

    // Créer l'élément du message
    const elementMessage = document.createElement('div');
    elementMessage.className = `alert ${classe}`;
    elementMessage.textContent = message;

    // Insérer le message en haut du contenu
    contenu.prepend(elementMessage);

    // Supprimer le message automatiquement après 5 secondes
    setTimeout(() => {
        elementMessage.remove();
    }, 5000);
}

// ============================================================
// 7. INITIALISATION DE L'APPLICATION
// ============================================================

/**
 * Fonction principale qui initialise l'application au chargement de la page
 * Vérifie si un utilisateur est déjà connecté et affiche la page appropriée
 */
function initialiserApplication() {
    // Mettre à jour la navigation
    mettreAJourNavigation();

    // Vérifier si un utilisateur est connecté
    const utilisateurConnecte = getUtilisateurConnecte();

    if (utilisateurConnecte) {
        // Appliquer la couleur de fond sauvegardée
        if (utilisateurConnecte.couleurFond) {
            document.body.style.backgroundColor = utilisateurConnecte.couleurFond;
        }
        // Afficher la page d'accueil
        afficherAccueil();
    } else {
        // Afficher la page de connexion
        afficherConnexion();
    }
}

// Démarrer l'application lorsque la page est complètement chargée
document.addEventListener('DOMContentLoaded', initialiserApplication);

// ============================================================
// FIN DU SCRIPT
// ============================================================