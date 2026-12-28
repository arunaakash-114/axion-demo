import { Link } from '../navigation'
import Legal from '../Legal'

const sections=[
  {name:'Website visits',body:<p>When you visit this website, your browser sends technical information such as an IP address, browser details and the requested page to the web server. Hosting services may log these requests to deliver pages and investigate errors.</p>},
  {name:'Enquiries',body:<>
    <p>The contact form uses your name, work email, company, selected topic and message to prepare a draft in your email app. Opening the draft passes those details to your email app. The website does not automatically send the message or save a copy in a form database.</p>
    <p>If you send the email, its recipient can use your details to respond and follow up on your enquiry. Check the recipient before sending. Leave out passwords, machine programs and confidential production records.</p>
  </>},
  {name:'Calculator and preferences',body:<p>The ROI calculator processes your entries in your browser. The calculator does not send them to Axion. The site uses temporary page state for selections and searches. The application does not set advertising or analytics cookies.</p>},
  {name:'Maps, images and videos',body:<>
    <p>Loading the map on the contact page connects your browser to Google. Photos and gallery videos may load from Pexels. These services receive technical request information, including your IP address, and may use cookies or similar technologies.</p>
    <p>Read the <Link href="https://policies.google.com/privacy">Google Privacy Policy</Link> and the <Link href="https://www.pexels.com/privacy-policy/">Pexels Privacy Policy</Link> for details. Your browser settings can restrict third-party content. Some features may then be unavailable.</p>
  </>},
  {name:'Retention and requests',body:<p>Sent messages may remain in email accounts and backups according to the settings of the providers involved. To ask about access, correction or deletion of information in an enquiry, contact us with the date and subject of the message. Please avoid including additional sensitive information.</p>}
]

export default function PrivacyPolicy(){
  return <Legal title="Privacy Policy" intro="How this website handles information when you browse, use the calculator or prepare an enquiry." sections={sections} other={{title:'Terms & Conditions',url:'/terms-and-conditions'}}/>
}

