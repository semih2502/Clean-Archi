import multer from "multer";
import { FormatPhoto } from "../../../application/annonce/StockagePhotos";

export const TAILLE_PHOTO_MAX_EN_OCTETS = 5 * 1024 * 1024; // 5 Mo
export const CHAMP_PHOTO = "photo";

// Multer lit un seul fichier, en mémoire : c'est le port StockagePhotos qui décide où l'écrire.
// Les limites coupent la lecture dès qu'elles sont dépassées.
export const uploadPhoto = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: TAILLE_PHOTO_MAX_EN_OCTETS, files: 1, fields: 0 },
}).single(CHAMP_PHOTO);

// Le type MIME et l'extension viennent du client et peuvent mentir :
// le format est déduit des premiers octets du fichier (signature).
export function detecterFormatPhoto(contenu: Buffer): FormatPhoto | null {
  if (contenu.length >= 3 && contenu[0] === 0xff && contenu[1] === 0xd8 && contenu[2] === 0xff) {
    return "jpg";
  }
  if (
    contenu.length >= 8 &&
    contenu.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  ) {
    return "png";
  }
  if (
    contenu.length >= 12 &&
    contenu.toString("ascii", 0, 4) === "RIFF" &&
    contenu.toString("ascii", 8, 12) === "WEBP"
  ) {
    return "webp";
  }
  return null;
}
