export type FormatPhoto = "jpg" | "png" | "webp";

export interface PhotoAStocker {
  contenu: Buffer;
  format: FormatPhoto;
}

// Port : où et comment les fichiers sont rangés (disque, S3...) ne regarde pas le cas d'usage.
export interface StockagePhotos {
  // Enregistre le fichier et renvoie le nom sous lequel il a été rangé.
  enregistrer(photo: PhotoAStocker): Promise<string>;
  supprimer(nom: string): Promise<void>;
}
