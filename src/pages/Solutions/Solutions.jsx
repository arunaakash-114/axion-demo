import { copy } from './content'
import {Words} from '../../animations/Kinetics.jsx'
import { SolutionShowcase } from '../../components/common/Layout/Layout.jsx'
import SolutionFlow from './SolutionFlow.jsx'

export default function Solutions(){
  return <>
    <section className="wrap solutionIntro">
      <small>{copy.label}</small>
      <h1><Words>{copy.heading}</Words></h1>
      <p>{copy.intro}</p>
      <SolutionShowcase heading="h2"/>
    </section>
    <SolutionFlow />
    <section className="wrap solutionReview">
      <small>{copy.operationsLabel}</small>
      <h2>{copy.operationsHeading}</h2>
      <SolutionShowcase start={4}/>
    </section>
  </>
}
