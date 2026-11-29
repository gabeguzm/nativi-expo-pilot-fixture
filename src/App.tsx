import React from 'react';
import {Route,Switch} from 'wouter';
import Home from './Home';
import Inspection from './Inspection';
import Report from './Report';

export default function App() {
  return <Switch>
    <Route path="/" component={Home}/>
    <Route path="/inspection/:id" component={Inspection}/>
    <Route path="/report" component={Report}/>
  </Switch>;
}