import {Words} from '../Kinetics'
import { SolutionShowcase } from '../Layout'

export default function Solutions(){
  return <>
    <section className="wrap solutionIntro">
      <small>Our solutions</small>
      <h1><Words>Connected manufacturing</Words></h1>
      <p>Explore tools for planning service, tracking output and managing CNC machines.</p>
      <SolutionShowcase heading="h2"/>
    </section>
    <section className="wrap solutionReview">
      <small>Operations</small>
      <h2>Shift insights and planning</h2>
      <SolutionShowcase start={4}/>
    </section>
  </>
}
