import React from 'react';
import {Link} from 'wouter';
import {spots,useInspectionState} from './inspection-state';

export default function Home() {
  const {completed} = useInspectionState();
  return <main>
    <h1>Field inspection</h1>
    <p>{completed.length} of {spots.length} complete</p>
    <ul>{spots.map(spot=><li key={spot.id}><Link href={'/inspection/'+spot.id}>{spot.name}</Link></li>)}</ul>
    <Link href="/report">Edit report</Link>
  </main>;
}