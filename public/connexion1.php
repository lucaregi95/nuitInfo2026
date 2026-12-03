<?php

ini_set('display_errors', 5);
error_reporting(E_ALL);

$bdd = null;
require_once('../bdd/bdd.php');

$email=null;
if(isset($_POST['email'])){
    $email=$_POST['email'];
}
$erreur=null;
$inscription=null;
if(isset($_GET['erreur'])){
    if ($_GET['erreur']=='unknown'){
        $erreur="Identifiants inexistants";
    }
    if ($_GET['erreur']=='incorrect'){
        $erreur="Identifiants incorrects";
    }
}

if(isset($_GET['page'])){
    $page=$_GET['page'];

}
$inscription="Pas de compte ? Inscrivez-vous";
?>