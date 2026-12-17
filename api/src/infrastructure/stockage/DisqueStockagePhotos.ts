import { randomUUID } from "node:crypto";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { PhotoAStocker, StockagePhotos } from "../../application/annonce/StockagePhotos";

// Adaptateur : range les photos dans un dossier local, sous un nom généré.
// Le nom d'origine envoyé par le client n'est jamais utilisé (risque de chemin malveillant).
export class DisqueStockagePhotos implements StockagePhotos {
  constructor(private readonly dossier: string) {}

  async enregistrer(photo: PhotoAStocker): Promise<string> {
    await mkdir(this.dossier, { recursive: true });
    const nom = `${randomUUID()}.${photo.format}`;
    await writeFile(path.join(this.dossier, nom), photo.contenu, { flag: "wx" });
    return nom;
  }

  async supprimer(nom: string): Promise<void> {
    await rm(path.join(this.dossier, path.basename(nom)), { force: true });
  }
}
