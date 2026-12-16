import { existsSync } from "node:fs";
import { join } from "node:path";

/** Vérifie au build/render qu’un fichier de /public existe réellement. */
export function publicFileExists(publicPath: string) {
  return existsSync(join(process.cwd(), "public", publicPath.replace(/^\//, "")));
}
