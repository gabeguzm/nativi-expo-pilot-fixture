import {useSyncExternalStore} from 'react';

export const spots = [
  {id:'nativi-sample',name:'North Gate',detail:'Check that the latch closes securely.'},
  {id:'pump',name:'Water Pump',detail:'Look for leaks around the valve.'},
];

type InspectionState = {completed:string[];note:string;photo:string|null};
let state:InspectionState = {completed:[],note:'',photo:null};
const listeners = new Set<()=>void>();
const subscribe = (listener:()=>void) => {
  listeners.add(listener);
  return () => {listeners.delete(listener);};
};
const snapshot = () => state;

function update(next:Partial<InspectionState>) {
  state = {...state,...next};
  for (const listener of listeners) listener();
}

export function useInspectionState() { return useSyncExternalStore(subscribe,snapshot,snapshot); }
export function complete(id:string) {
  if (!state.completed.includes(id)) update({completed:[...state.completed,id]});
}
export function saveReport(note:string,photo:string|null) { update({note,photo}); }