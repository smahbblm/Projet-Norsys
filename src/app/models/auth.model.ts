import { User } from './user.model';

// Modèle pour les données de connexion
export interface LoginData {
  email: string;
  password: string;
  rememberMe?: boolean; // optionnel : se souvenir de moi
}

// Modèle pour les données d'inscription
export interface RegisterData {
  email: string;
  password: string;
  confirmPassword: string;
  nom_complet: string;
  num_tele: string;/*06-53-63-84-21 dans la base de données  numero de telephonne  doit etre string */
}

// Modèle pour la réponse du serveur
export interface AuthResponse {
  success: boolean; /*cette variable est fait  pour savoir  est ce que  l'utilisateur a bien réaliser  que ce soit l'inscription ou bien non */
  message: string;
  user?: User;
  token?: string;
  refreshToken?: string;
}

// Modèle pour la réinitialisation du mot de passe
export interface ResetPasswordData {
  email: string;
}
