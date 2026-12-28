import {useReducedMotion} from '../useMotion'
import { siteHref } from '../sitePaths'
import './gallery.css'
import { Link } from '../navigation'
import {useRef,useState} from 'react'
import { Page, Photo } from '../Layout'
const items=[
  [3862638,'Workstation inspection','An inspection can hold up a job even when machining is complete. Separate pieces awaiting approval from those released.','production-monitoring'],
  [3862149,'Shift coordination','A shared review helps the next team distinguish open alerts from events that have already been resolved.','smart-operator-dashboard'],
  [4483775,'Materials picking','A picker follows an aisle to collect the next kit. Compare request and pick times to find where a queue begins.','downtime'],
  [3862636,'Reviewing trends','Teams compare reports from different shifts. Check the meter boundary before drawing conclusions from a change in energy use.','energy-monitoring'],
  [4483613,'Team handover','A short discussion can reveal why a task remained open at the end of the shift. Record the next action while the details are fresh.','mobile-applications'],
  [3862628,'Document review','A job sheet links the part number to its drawing and program revision. Keep the approved version visible at handover.','program-transfer'],
  [3862132,'Control room','Operators compare alerts across machines. The time of the last reading helps distinguish a quiet line from a missing update.','smart-operator-dashboard'],
  [2569839,'Shared equipment','Energy readings may include pumps and other shared loads. Record which equipment a meter covers before comparing jobs.','energy-monitoring'],
  [3862135,'Planning review','A drawing review is a useful point to confirm that the work order and machine program use the same revision.','program-transfer'],
  [2760241,'Component inspection','Link the latest inspection to a machine ID and meter reading so the next service can be scheduled.','maintenance-monitoring'],
  [1108101,'Machine operation','An operator works at a machine station. A useful shift record pairs the active job with the last accepted part count.','smart-operator-dashboard'],
  [256297,'Production floor','A wide view of the production area. Compare output by work center to locate the stage where unfinished work builds up.','production-monitoring'],
  [2760243,'Equipment inspection','A technician checks a large assembly. Service notes can link inspection findings to running hours and the next scheduled review.','maintenance-monitoring'],
  [3862618,'Engineering review','Engineers discuss equipment on the line. Reviewing the longest interruptions with operators helps explain gaps in a shift report.','downtime'],
  [236722,'Night operations','The plant remains illuminated after dark. Compare overnight meter readings with the production schedule to identify baseline demand.','energy-monitoring'],
  [4483610,'Warehouse logistics','Storage racks hold materials for upcoming jobs. A material delay alert can help shift leads coordinate replenishment.','mobile-applications'],
  [3846554,'Programming workspace','A laptop at a workshop bench. A program handoff record connects the approved revision to the work order and destination machine.','program-transfer'],
  [257700,'Plant infrastructure','A view of industrial towers and pipework. Define which shared equipment a meter covers before comparing energy use across departments.','energy-monitoring']
]
const observations = {
  3862638:'If 48 pieces reach inspection and four remain on hold, what quantity can the next operation use? Record the release time alongside the final count.',
  3862149:'Choose one open alert and ask the outgoing and incoming leads who owns it. If their answers differ, add an owner and next review time.',
  4483775:'Was the kit still waiting to be picked, or was it ready but waiting for transport? A collection timestamp separates the two.',
  3862636:'Compare two batches of the same part. Record both kilowatt-hours and accepted pieces so a smaller order does not look more efficient by default.',
  4483613:'Which task needs a decision before work can continue? A short mobile note should name the task, the person responsible and the time of the next check.',
  3862628:'When a drawing changes mid-order, can the next shift identify which pieces were made under each revision? Record the change against a batch identifier.',
  3862132:'Check the last update time on two displays for the same machine. A difference may explain why one view still shows a previous state.',
  2569839:'Which loads serve more than one line? Keep shared consumption visible when comparing individual production areas.',
  3862135:'Ask the program owner to match the drawing, work order and intended controller. Record the approved revision in the handover.',
  2760241:'What was the operating-hour reading at the last inspection? Compare the hours since that check with the documented service interval.',
  1108101:'Ask how many parts leave the fixture in a normal cycle. Compare that number with a trial run or a partially loaded fixture.',
  256297:'Follow one batch between stations. Where does the queue grow, and how long does a finished piece wait for its next operation?',
  2760243:'If a machine runs a second shift next week, when will the next service threshold arrive? Update the forecast using planned running hours.',
  3862618:'Pick the most frequent interruption and the longest interruption. Which accounts for more minutes over a full week?',
  236722:'Compare an idle night with a scheduled run. Identify which shared loads remain active in both periods before estimating potential savings.',
  4483610:'Can the receiving team see when a kit is ready? Compare the time of the message with the time the kit reached the line.',
  3846554:'If two files have the same name, where is the approved revision recorded? Check the program register before relying on a timestamp.',
  257700:'List the processes served by each meter. If one area changes its shift pattern, mark the date in the comparison report.'
}

const clips = [
  [855255, '3D printing', 'Watch the print head move across the build plate during an additive manufacturing cycle.'],
  [8084614, 'Programmable robotics', 'See how a small humanoid robot coordinates its joints through a sequence of movements.']
]

function VideoGallery(){
  const autoplay = !useReducedMotion()
  return <section className="videoGallery" aria-labelledby="video-heading">
    <small>Video gallery</small>
    <h2 id="video-heading">Technology in motion</h2>
    <div className="row g-4">
      {clips.map(([id,title,description])=>{
        const url='https://videos.pexels.com/video-files/'+id+'/'+id+'-hd_1280_720_25fps.mp4'
        return <figure key={id} className="col-md-6 mb-0">
          <video key={String(autoplay)} controls autoPlay={autoplay} loop muted playsInline preload="metadata" aria-label={title}>
            <source src={url} type="video/mp4"/>
            <source src={siteHref('/videos/'+id+'.mp4')} type="video/mp4"/>
            <a href={url}>Watch {title}</a>
          </video>
          <figcaption>
            <h3>{title}</h3>
            <p>{description}</p>
          </figcaption>
        </figure>
      })}
    </div>
  </section>
}

export default function Gallery(){
  const dialog=useRef(null)
  const [selected,setSelected]=useState(items[0])
  function move(step){
    dialog.current.dataset.direction=step===1?"next":"prev"
    setSelected(item=>items[(items.indexOf(item)+step+items.length)%items.length])
    dialog.current.scrollTop=0
  }
  return <Page title="Gallery" intro="Explore industrial workspaces, equipment and teams.">
    <VideoGallery/>
    <small>Industrial photography</small><h2>From the workstation to the plant</h2>
    <p>Select a photo to enlarge it and explore a related solution. These stock photos illustrate common industrial settings.</p>
    <div className="row g-4">{items.map(item=>
      <div className="col-sm-6 col-lg-4" key={item[0]}>
        <button className="gallery" onClick={()=>{delete dialog.current.dataset.direction;setSelected(item);dialog.current.showModal()}}>
          <Photo id={item[0]} loading="lazy"/>{item[1]} ↗
        </button>
        <p className="mt-2 fs-6">{item[2]}</p>
      </div>)}</div>
    <dialog onKeyDown={event=>{
      if(event.key==='ArrowLeft') move(-1)
      if(event.key==='ArrowRight') move(1)
    }} ref={dialog} aria-label={selected[1]} className="gallery-view"><button className="float-end" onClick={()=>dialog.current.close()}>Close ×</button>
      <div className="photoControls"><button onClick={()=>move(-1)} aria-label="Previous photo">←</button><span aria-live="polite">{items.indexOf(selected)+1} / {items.length}</span><button onClick={()=>move(1)} aria-label="Next photo">→</button></div>
      <Photo key={selected[0]} id={selected[0]} alt={selected[1]}/><h3 className="mt-3">{selected[1]}</h3><p>{selected[2]}</p>
      <div className="observation"><small>What to look for</small>{observations[selected[0]]}</div>
      <Link href={"/solutions/"+selected[3]}>Explore related solution →</Link></dialog>
  </Page>
}

