<?php
session_start();
ini_set('display_errors', 5);
error_reporting(E_ALL);

$connexion = null;
require_once('../bdd/connexion.php');
require_once('../../src/model/Utilisateur.php');
require_once('../../src/repository/UtilisateurRepository.php');

$utilisateur = new UtilisateurRepository();


$email = $_POST["email"];
$mdp   = $_POST["mdp"];
if(isset($_POST["page"])){
    $page  = $_POST["page"];}

$rep = new UtilisateurRepository();
$result = $rep->getUtilisateurParEmail($email);


if (!$result) {

    header("Location: connexion.php?erreur=unknown");
} else {
    if (password_verify($mdp, $result->getMotDePasse())) {

        $_SESSION['id_utilisateur'] = $result->getIdUtilisateur();
        $_SESSION['email'] = $result->getEmail();

        header("location:accueil.php");
    } else {
        header("Location: connexion.php?erreur=incorrect");
    }
}

?>