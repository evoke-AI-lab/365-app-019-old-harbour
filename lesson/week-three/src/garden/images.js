import {collection} from './catalogue.js'

// Keep the original JPEGs out of the initial script. The official preview
// and both Next builds copy the same byte-identical lesson resources.
const base=process.env.NEXT_PUBLIC_BASE_PATH+'/work/resources/'
export const images=Object.freeze(Object.fromEntries(
  collection.map(({key})=>[key,base+'photo-'+key+'.jpg'])
))
