import { __index_html, __public, __css_dir} from "./utils/paths.js"
import { join } from "node:path"
import { readFile } from "node:fs"
const __main_css_filename = join(__css_dir, 'main.css')
console.log('chemin abs /public/css/main.css', __main_css_filename)
readFile(__index_html, function(err, data) {
    if(!err) console.log('data', data.toString())
    else console.error('erreur lecture', err)
})

readFile(__main_css_filename, function(err, data) {
    if(!err) console.log('data', data.toString())
    else console.error('erreur lecture', err)
})