<?php
session_start();
require_once "../../bdd/bdd.php";
require_once "../model/Utilisateur.php";
require_once "../repository/UtilisateurRepository.php";

if (isset($_POST['email'], $_POST['mot_de_passe'])) {
    $repo = new UtilisateurRepository();


    if ($repo->getUtilisateurParEmail($_POST['email']) !== null) {
        header("location:../../public/inscription.php?erreur=email");
        exit();
    }

    $utilisateur = new Utilisateur(
        null,
        $_POST['email'],
        password_hash($_POST['mot_de_passe'], PASSWORD_DEFAULT)
    );

    $repo->ajouterUtilisateur($utilisateur);
    header("location:../../public/connexion.php");
    exit();
}

header("location:../../public/inscription.php");
exit();
