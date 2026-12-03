<?php

class Utilisateur
{
    private $idUtilisateur;
    private  $email;
    private  $motDePasse;

    /**
     * @param $idUtilisateur
     * @param $email
     * @param $motDePasse
     */
    public function __construct($idUtilisateur, $email, $motDePasse)
    {
        $this->idUtilisateur = $idUtilisateur;
        $this->email = $email;
        $this->motDePasse = $motDePasse;
    }


    /**
     * @return mixed
     */
    public function getIdUtilisateur()
    {
        return $this->idUtilisateur;
    }

    /**
     * @param mixed $idUtilisateur
     */
    public function setIdUtilisateur($idUtilisateur)
    {
        $this->idUtilisateur = $idUtilisateur;
    }

    /**
     * @return mixed
     */
    public function getMotDePasse()
    {
        return $this->motDePasse;
    }

    /**
     * @param mixed $motDePasse
     */
    public function setMotDePasse($motDePasse)
    {
        $this->motDePasse = $motDePasse;
    }

    /**
     * @return mixed
     */
    public function getEmail()
    {
        return $this->email;
    }

    /**
     * @param mixed $email
     */
    public function setEmail($email)
    {
        $this->email = $email;
    }


}