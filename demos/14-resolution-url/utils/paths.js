import { readFile } from "node:fs";
/**
 * resolve et join sont très similaires
 *  resolve retourne peu importe les paramètres (chemins intermédaires) un chemin absolu
 *  join retourne un chémin qui dépend directement paramètres (si présence chemin abs => chemin abs, si pas chemin abs => pas de chemin abs final)
 *  Usage Gen.
 *      resolve  de construire la racine en abs
 *      join chemin relatif par rapport à la racine 
 */
import { dirname, resolve, join } from 'node:path'
import { fileURLToPath } from 'node:url'
console.log('__filename', import.meta.url)
const __filename = fileURLToPath(import.meta.url)
const __utils_dir = dirname(__filename)
const rootPath = resolve(__utils_dir, '..')
export const __public = resolve(rootPath, 'public')
export const __index_html = join(rootPath, 'public', 'html', 'index.html' )
export const __css_dir = join(__public, 'css')