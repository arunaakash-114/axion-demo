import { Link } from '../navigation'
import Legal from '../Legal'

const sections=[
  {name:'Using this website',body:<p>These terms cover the public STM MEXA website, its articles and its interactive tools. Use the website for lawful purposes. Do not disrupt access, attempt to access restricted systems or submit misleading information.</p>},
  {name:'Products and examples',body:<p>Photos, sample dashboards and worked examples illustrate manufacturing workflows. Confirm equipment compatibility, features, implementation requirements and prices with the project team before making a purchase. A separate written agreement sets the scope of any services you order.</p>},
  {name:'Estimates and guidance',body:<p>The ROI calculator uses the values you enter. Actual savings depend on operating conditions, costs and recoverable production time. Results are estimates and do not guarantee a return. Follow the equipment manufacturer’s instructions and your site procedures for operating and servicing machinery.</p>},
  {name:'Content and permissions',body:<p>STM MEXA and its licensors retain their respective rights in the site’s content and branding. You may share links to these pages. Check applicable permissions before republishing text or images, including any third-party photographs.</p>},
  {name:'External services',body:<p>Maps, external links and email applications may be provided by other organisations. Their own terms and privacy practices apply when you use those services. Review the <Link href="/privacy-policy">Privacy Policy</Link> for details about information shared while browsing.</p>},
  {name:'Enquiries and appointments',body:<p>Opening an email draft does not submit an order, book a demonstration or confirm a meeting. Send your enquiry through your email app and wait for confirmation before arranging a visit.</p>}
]

export default function TermsConditions(){
  return <Legal title="Terms & Conditions" intro="Guidelines for using STM MEXA’s website, manufacturing resources and online tools." sections={sections} other={{title:'Privacy Policy',url:'/privacy-policy'}}/>
}

