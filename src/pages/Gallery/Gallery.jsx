import { items, copy } from './content'
import './gallery.css'
import {useRef,useState} from 'react'
import { Page, Photo } from '../../components/common/Layout/Layout.jsx'

export default function Gallery(){
  const dialog=useRef(null)
  const [selected,setSelected]=useState(items[0])
  function move(step){
    dialog.current.dataset.direction=step===1?"next":"prev"
    setSelected(item=>items[(items.indexOf(item)+step+items.length)%items.length])
    dialog.current.scrollTop=0
  }
  return <Page title={copy.title}>
    <div className="row g-4">{items.map(item=>
      <div className="col-sm-6 col-lg-4" key={item.id}>
        <button className="gallery" onClick={()=>{delete dialog.current.dataset.direction;setSelected(item);dialog.current.showModal()}}>
          <Photo id={item.id} loading="lazy"/>{item.title}
        </button>
      </div>)}</div>
    <dialog onKeyDown={event=>{
      if(event.key==='ArrowLeft') move(-1)
      if(event.key==='ArrowRight') move(1)
    }} ref={dialog} aria-label={selected.title} className="gallery-view"><button className="float-end" onClick={()=>dialog.current.close()}>Close ×</button>
      <div className="photoControls"><button onClick={()=>move(-1)} aria-label="Previous photo">←</button><span aria-live="polite">{items.indexOf(selected)+1} / {items.length}</span><button onClick={()=>move(1)} aria-label="Next photo">→</button></div>
      <Photo key={selected.id} id={selected.id} alt={selected.title}/><h3 className="mt-3">{selected.title}</h3>
    </dialog>
  </Page>
}
