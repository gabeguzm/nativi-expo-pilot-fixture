import React from 'react';
import {Link,useParams} from 'wouter';
import {complete,spots,useInspectionState} from './inspection-state';

export default function Inspection() {
  const {id} = useParams<{id:string}>();
  const {completed} = useInspectionState();
  const spot = spots.find(item=>item.id===id);
  if (!spot) return <main><h1>Inspection unavailable</h1><Link href="/">Back to list</Link></main>;
  const done = completed.includes(spot.id);
  return <main>
    <h1>{spot.name}</h1><p>{spot.detail}</p>
    <button disabled={done} onClick={()=>complete(spot.id)}>{done?'Complete':'Mark complete'}</button>
    <Link href="/">Back to list</Link>
  </main>;
}