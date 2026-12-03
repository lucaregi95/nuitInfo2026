<?php
class Invention
{

private $id_invention;
private $nom_auteur;
private $prenom_auteur;
private $nom_oeuvre;
private $date_invention;
private $description;

    /**
     * @param $id_invention
     * @param $description
     * @param $date_invention
     * @param $nom_oeuvre
     * @param $prenom_auteur
     * @param $nom_auteur
     */
    public function __construct($id_invention, $description, $date_invention, $nom_oeuvre, $prenom_auteur, $nom_auteur)
    {
        $this->id_invention = $id_invention;
        $this->description = $description;
        $this->date_invention = $date_invention;
        $this->nom_oeuvre = $nom_oeuvre;
        $this->prenom_auteur = $prenom_auteur;
        $this->nom_auteur = $nom_auteur;
    }


    /**
     * @return mixed
     */
    public function getIdInvention()
    {
        return $this->id_invention;
    }

    /**
     * @param mixed $id_invention
     */
    public function setIdInvention($id_invention)
    {
        $this->id_invention = $id_invention;
    }

    /**
     * @return mixed
     */
    public function getNomAuteur()
    {
        return $this->nom_auteur;
    }

    /**
     * @param mixed $nom_auteur
     */
    public function setNomAuteur($nom_auteur)
    {
        $this->nom_auteur = $nom_auteur;
    }

    /**
     * @return mixed
     */
    public function getPrenomAuteur()
    {
        return $this->prenom_auteur;
    }

    /**
     * @param mixed $prenom_auteur
     */
    public function setPrenomAuteur($prenom_auteur)
    {
        $this->prenom_auteur = $prenom_auteur;
    }

    /**
     * @return mixed
     */
    public function getNomOeuvre()
    {
        return $this->nom_oeuvre;
    }

    /**
     * @param mixed $nom_oeuvre
     */
    public function setNomOeuvre($nom_oeuvre)
    {
        $this->nom_oeuvre = $nom_oeuvre;
    }

    /**
     * @return mixed
     */
    public function getDateInvention()
    {
        return $this->date_invention;
    }

    /**
     * @param mixed $date_invention
     */
    public function setDateInvention($date_invention)
    {
        $this->date_invention = $date_invention;
    }

    /**
     * @return mixed
     */
    public function getDescription()
    {
        return $this->description;
    }

    /**
     * @param mixed $description
     */
    public function setDescription($description)
    {
        $this->description = $description;
    }


}