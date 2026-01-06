import { Utilisateur } from "../models/utilisateur.model";

export function createUtilisateur(id: number, nom: string, prenom: string, email: string): Utilisateur {
    return {
        id,
        nom,
        prenom,
        email
    };
}