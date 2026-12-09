// Tipos relacionados con las características de la mascota

export type PetSpecies = 'perro' | 'gato' | 'otro';
export type PetSize = 'pequeno' | 'mediano' | 'grande';

export interface PetTraits {
  species: PetSpecies;
  breedOrMix: string;
  primaryColor: string;
  secondaryColor?: string;
  size: PetSize;
  earShape?: string;
  hasCollar?: boolean;
  distinctiveMarks: string;
}