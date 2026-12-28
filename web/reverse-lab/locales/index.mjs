// Add a reader here. Its own module supplies the copy, routes and optional local calculation.
import ja from './ja.mjs'
import ko from './ko.mjs'
import id from './id.mjs'
import vi from './vi.mjs'
import pt from './pt-br.mjs'
import es from './es.mjs'
import fr from './fr.mjs'
import de from './de.mjs'
import it from './it.mjs'

export const readers = [ja, ko, id, vi, pt, es, fr, de, it]
