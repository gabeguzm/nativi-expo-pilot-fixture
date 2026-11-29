import React,{useState} from 'react';
import {Link} from 'wouter';
import {saveReport,useInspectionState} from './inspection-state';

export default function Report() {
  const saved = useInspectionState();
  const [note,setNote] = useState(saved.note);
  const [photo,setPhoto] = useState(saved.photo);
  const [message,setMessage] = useState('');
  return <main>
    <h1>Inspection report</h1>
    <label>Report note<textarea value={note} onChange={e=>setNote(e.target.value)}/></label>
    <label>Evidence photo<input type="file" accept="image/jpeg,image/png" onChange={e=>{
      const file=e.target.files?.[0];
      if (!file) return;
      if (!['image/jpeg','image/png'].includes(file.type)||file.size>5_000_000) {
        setMessage('Choose a JPEG or PNG under 5 MB');return;
      }
      setPhoto(file.name);setMessage('');
    }}/></label>
    <p>{photo??'No photo selected'}</p>
    <button onClick={()=>{saveReport(note,photo);setMessage('Report saved');}}>Save report</button>
    {message&&<p role="status">{message}</p>}
    <Link href="/">Back to list</Link>
  </main>;
}