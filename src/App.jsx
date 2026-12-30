import {useMotion} from './hooks/useMotion.js'
import './styles/motion.css'
import FurtherReading from './components/FurtherReading/FurtherReading.jsx'
import Header from './components/common/Header/Header'
import { sitePath } from './routes/sitePaths.js'
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy'
import TermsConditions from './pages/TermsConditions/TermsConditions'
import Footer from './components/common/Footer/Footer'
import FloatingActions from './components/common/FloatingActions/FloatingActions.jsx'
import { ProjectInvite } from './pages/Home/HomeSections'
import Guide from './components/Guide/Guide.jsx'
import Home from './pages/Home/Home'
import DowntimeStory from './pages/Home/DowntimeStory'
import AboutUs from './pages/AboutUs/AboutUs'
import Solutions from './pages/Solutions/Solutions'
import HelpCenter from './pages/HelpCenter/HelpCenter'
import AxaChat from './pages/HelpCenter/AxaChat.jsx'
import Gallery from './pages/Gallery/Gallery'
import Blogs, { BlogArticle } from './pages/Blogs/Blogs'
import { routes } from './routes/routes.js'
import SiteMap from './pages/SiteMap/SiteMap'
import GettingStarted from './pages/GettingStarted/GettingStarted'
import './styles/experience.css'
import './styles/kinetics.css'
import ContactUs from './pages/ContactUs/ContactUs'
import MaintenanceMonitoring from './pages/Solutions/MaintenanceMonitoring/MaintenanceMonitoring'
import ProductionMonitoring from './pages/Solutions/ProductionMonitoring/ProductionMonitoring'
import ProgramTransfer from './pages/Solutions/ProgramTransfer/ProgramTransfer'
import EnergyMonitoring from './pages/Solutions/EnergyMonitoring/EnergyMonitoring'
import Downtime from './pages/Solutions/Downtime/Downtime'
import SmartOperatorDashboard from './pages/Solutions/SmartOperatorDashboard/SmartOperatorDashboard'
import MobileApplications from './pages/Solutions/MobileApplications/MobileApplications'
import ROICalculator from './pages/Solutions/ROICalculator/ROICalculator'

const pages = {
  '/':Home, '/about-us':AboutUs, '/solutions':Solutions, '/help-center':HelpCenter,
  '/gallery':Gallery, '/blogs':Blogs, '/contact-us':ContactUs,
  '/getting-started':GettingStarted, '/sitemap':SiteMap,
  '/privacy-policy':PrivacyPolicy, '/terms-and-conditions':TermsConditions,
  '/solutions/maintenance-monitoring':MaintenanceMonitoring,
  '/solutions/production-monitoring':ProductionMonitoring,
  '/solutions/program-transfer':ProgramTransfer,
  '/solutions/energy-monitoring':EnergyMonitoring,
  '/solutions/downtime':Downtime,
  '/solutions/smart-operator-dashboard':SmartOperatorDashboard,
  '/solutions/mobile-applications':MobileApplications,
  '/solutions/roi-calculator':ROICalculator
}
const path = sitePath === '/roi-calculator' ? '/solutions/roi-calculator' : sitePath
const route = routes.find(item=>item.url===path)
const CurrentPage = route?.sections ? BlogArticle : pages[path]
document.title = (route?.title ?? 'Page missing') + ' | STM MEXA'

export default function App(){
  useMotion()
  return <>
    <Header path={path} />
    <main id="main" tabIndex={-1} className={"page-"+(path.slice(1).split("/").pop() || "home")}>
      {CurrentPage ? <CurrentPage post={route} /> : <SiteMap missing />}
      <FurtherReading page={route?.title} />
      {CurrentPage === Home && <DowntimeStory />}
      <Guide page={route?.title} />
      {CurrentPage === Home && <ProjectInvite />}
    </main>
    <Footer/>
    <FloatingActions>
      <AxaChat />
    </FloatingActions>
  </>
}
