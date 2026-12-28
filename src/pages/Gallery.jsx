import './gallery.css'
import {useRef,useState} from 'react'
import { Page, Photo } from '../Layout'
const items=[
  [3862638,'Workstation inspection'],
  [3862149,'Shift coordination'],
  [4483775,'Materials picking'],
  [3862636,'Reviewing trends'],
  [4483613,'Team handover'],
  [3862628,'Document review'],
  [3862132,'Control room'],
  [2569839,'Shared equipment'],
  [3862135,'Planning review'],
  [2760241,'Component inspection'],
  [1108101,'Machine operation'],
  [256297,'Production floor'],
  [2760243,'Equipment inspection'],
  [3862618,'Engineering review'],
  [236722,'Night operations'],
  [4483610,'Warehouse logistics'],
  [3846554,'Programming workspace'],
  [257700,'Plant infrastructure']
]
export default function Gallery(){
  const dialog=useRef(null)
  const [selected,setSelected]=useState(items[0])
  function move(step){
    dialog.current.dataset.direction=step===1?"next":"prev"
    setSelected(item=>items[(items.indexOf(item)+step+items.length)%items.length])
    dialog.current.scrollTop=0
  }
  return <Page title="Gallery">
    <div className="row g-4">{items.map(item=>
      <div className="col-sm-6 col-lg-4" key={item[0]}>
        <button className="gallery" onClick={()=>{delete dialog.current.dataset.direction;setSelected(item);dialog.current.showModal()}}>
          <Photo id={item[0]} loading="lazy"/>{item[1]}
        </button>
      </div>)}</div>
    <dialog onKeyDown={event=>{
      if(event.key==='ArrowLeft') move(-1)
      if(event.key==='ArrowRight') move(1)
    }} ref={dialog} aria-label={selected[1]} className="gallery-view"><button className="float-end" onClick={()=>dialog.current.close()}>Close ×</button>
      <div className="photoControls"><button onClick={()=>move(-1)} aria-label="Previous photo">←</button><span aria-live="polite">{items.indexOf(selected)+1} / {items.length}</span><button onClick={()=>move(1)} aria-label="Next photo">→</button></div>
      <Photo key={selected[0]} id={selected[0]} alt={selected[1]}/><h3 className="mt-3">{selected[1]}</h3>
    </dialog>
  </Page>
}

