<?php
session_start();
require_once "../../bdd/bdd.php";
require_once "../model/Invention.php";
require_once "../repository/InventionRepository.php";

if (!isset($_SESSION['id_utilisateur'])) {
    header("location:../../public/connexion.php");
    exit();
}

if (isset($_POST['nom_auteur'], $_POST['prenom_auteur'], $_POST['nom_oeuvre'], $_POST['description'], $_POST['date_invention'])) {
    $invention = new Invention(
        null,
        $_POST['nom_auteur'],
        $_POST['prenom_auteur'],
        $_POST['nom_oeuvre'],
        $_POST['description'],
        $_POST['date_invention']
    );

    (new InventionRepository())->ajouterInvention($invention);
}

header("location:../../public/inventions.php");
exit();
