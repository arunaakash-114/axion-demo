import { sections, copy } from './content'
import Legal from '../../components/Legal/Legal.jsx'

export default function TermsConditions(){
  return <Legal title={copy.title} intro={copy.intro} sections={sections} other={{title:'Privacy Policy',url:'/privacy-policy'}}/>
}
