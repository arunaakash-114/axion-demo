import { sections, copy } from './content'
import Legal from '../../components/Legal/Legal.jsx'

export default function PrivacyPolicy(){
  return <Legal title={copy.title} intro={copy.intro} sections={sections} other={{title:'Terms & Conditions',url:'/terms-and-conditions'}}/>
}
