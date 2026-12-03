<?php
require_once __DIR__.'../../bdd/connexion.php';
class UtilisateurRepository{

    private $connexionBdd;
    public function __construct(){
        $this->connexionBdd = (new Bdd())->getConnexionBdd();
    }

    public function getUtilisateur($id_utilisateur){
        $req = $this->connexionBdd->prepare("SELECT * FROM utilisateur WHERE id_utilisateur = :id_utilisateur");
        $req->bindValue(':id_utilisateur', $id_utilisateur);
        $req->execute();
        $result = $req->fetch();
        $utilisateur = new Utilisateur($result["id_utilisateur"],$result["email"],$result["mot_de_passe"]);
        return $utilisateur;
    }


    public function getUtilisateurParEmail($email){
        $req = $this->connexionBdd->prepare("SELECT * FROM utilisateur WHERE email = :email");
        $req->bindValue(':email', $email);
        $req->execute();
        $result = $req->fetch();
        if(!$result){
            return null;
        }
        return new Utilisateur($result["id_utilisateur"],$result["email"],$result["mot_de_passe"]);
    }

    public function ajouterUtilisateur(Utilisateur $utilisateur){
        $sql = "INSERT INTO utilisateur(email, mot_de_passe) VALUES(:email, :mot_de_passe)";
        $req = $this->connexionBdd->prepare($sql);
        $req->bindValue(':email', $utilisateur->getEmail());
        $req->bindValue(':mot_de_passe', $utilisateur->getMotDePasse());
        $req->execute();
    }

    public function modifierUtilisateur(Utilisateur $utilisateur){
        $sql = "UPDATE utilisateur SET email=:email, mot_de_passe=:mot_de_passe WHERE id_utilisateur=:id_utilisateur";
        $req = $this->connexionBdd->prepare($sql);
        $req->bindValue(':email', $utilisateur->getEmail());
        $req->bindValue(':mot_de_passe', $utilisateur->getMotDePasse());
        $req->bindValue(':id_utilisateur', $utilisateur->getIdUtilisateur());
        $req->execute();
    }

    public function supprimerUtilisateur($id_utilisateur){
        $req = $this->connexionBdd->prepare("DELETE FROM utilisateur WHERE id_utilisateur = :id_utilisateur");
        $req->bindValue(':id_utilisateur', $id_utilisateur);
        $req->execute();
    }
}