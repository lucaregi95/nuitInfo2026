<?php
require_once __DIR__.'/../../bdd/connexion.php';
class InventionRepository{

    private $connexionBdd;
    public function __construct(){
        $this->connexionBdd = (new Bdd())->getConnexionBdd();
    }

    public function getInvention($id_invention){
        $req = $this->connexionBdd->prepare("SELECT * FROM invention WHERE id_invention = :id_invention");
        $req->bindValue(':id_invention', $id_invention);
        $req->execute();
        $result = $req->fetch();
        $invention = new Invention($result["id_invention"],$result["nom_auteur"],$result["prenom_auteur"],$result["nom_oeuvre"],$result["description"],$result["date_invention"]);
        return $invention;
    }

    public function getAllInventions(){
        $req = $this->connexionBdd->prepare("SELECT * FROM invention");
        $req->execute();
        $results = $req->fetchAll();
        $tabInvention = array();
        foreach($results as $result){
            $tabInvention[] = new Invention($result["id_invention"],$result["nom_auteur"],$result["prenom_auteur"],$result["nom_oeuvre"],$result["description"],$result["date_invention"]);
        }
        return $tabInvention;
    }

    public function ajouterInvention(Invention $invention){
        $sql = "INSERT INTO invention(nom_auteur, prenom_auteur, nom_oeuvre, description, date_invention)
            VALUES(:nom_auteur, :prenom_auteur, :nom_oeuvre, :description, :date_invention)";
        $req = $this->connexionBdd->prepare($sql);
        $req->bindValue(':nom_auteur', $invention->getNomAuteur());
        $req->bindValue(':prenom_auteur', $invention->getPrenomAuteur());
        $req->bindValue(':nom_oeuvre', $invention->getNomOeuvre());
        $req->bindValue(':description', $invention->getDescription());
        $req->bindValue(':date_invention', $invention->getDateInvention());
        $req->execute();
    }

    public function modifierInvention(Invention $invention){
        $sql = "UPDATE invention SET nom_auteur=:nom_auteur, prenom_auteur=:prenom_auteur, nom_oeuvre=:nom_oeuvre, description=:description, date_invention=:date_invention WHERE id_invention=:id_invention";
        $req = $this->connexionBdd->prepare($sql);
        $req->bindValue(':nom_auteur', $invention->getNomAuteur());
        $req->bindValue(':prenom_auteur', $invention->getPrenomAuteur());
        $req->bindValue(':nom_oeuvre', $invention->getNomOeuvre());
        $req->bindValue(':description', $invention->getDescription());
        $req->bindValue(':date_invention', $invention->getDateInvention());
        $req->bindValue(':id_invention', $invention->getIdInvention());
        $req->execute();
    }

    public function supprimerInvention($id_invention){
        $req = $this->connexionBdd->prepare("DELETE FROM invention WHERE id_invention = :id_invention");
        $req->bindValue(':id_invention', $id_invention);
        $req->execute();
    }
}
