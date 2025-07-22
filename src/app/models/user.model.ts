export interface User {
  id: number;
  email: string;
  nom?: string;
  prenom?: string;
  token?: string;
  dateCreation?: Date;
  dateModification?: Date;
  role?: string; // 'admin', 'user', etc.
  isActive?: boolean;
}
