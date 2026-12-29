// Route geometry lives with the building. A tour combines named walking
// segments, a source for the venue and a set of stops for both directions.
import {stelleTours} from './stelle-tours.js'
import {gateTours} from './gate-tours.js'
import {greenTours} from './green-tours.js'
import {courtTours} from './conference-tours.js'

import {centreTours} from './centre-tours.js'

import {meetingTours} from './meeting-tours.js'

import {adminTours} from './admin-tours.js'

const tours=[adminTours,...meetingTours,...centreTours,stelleTours,...courtTours,...greenTours,...gateTours]
const byKey=new Map()
export const interiorGuides=[]
export const interiorSources={}
for(const {group,record,note,starts,routes} of tours){
  for(const [key,[title,detail,view,path,steps,look=key,transfer]] of Object.entries(routes)){
    if(byKey.has(key))throw Error('Duplicate indoor walk '+key)
    const [from,code]=starts[view]
    byKey.set(key,{path,steps,code,transfer})
    interiorSources[key]=record
    interiorGuides.push({key,title,detail,view,from,group,look,image:key,scenic:true,interior:true,note})
  }
}
function interiorPath({leg,join},key,{path,steps,code}){
  const points=join(...path.map(item=>{
    if(typeof item==='string')return leg(item)
    const [name,start,end,reversed]=item
    const path=leg(name).slice(start,end)
    return reversed?path.reverse():path
  }))
  if(steps.at(-1)[0]!==points.length-1)throw Error('Check final stop in '+key+' · '+(points.length-1))
  return {points,code,signs:steps.map(([i,,text])=>[i,text.split('。')[0]]),back:steps.map(([i,,,text])=>[i,text])}
}
export function interiorBranch(parts,{key},model,strip){
  const route=byKey.get(key),{transfer}=route
  const first=strip(interiorPath(parts,key,route))
  if(!transfer)return {stages:[first],total:first.end}
  const lift=model.lifts.find(l=>l.id===transfer.lift)
  if(!lift)throw Error('Missing lift '+transfer.lift)
  const upper=strip(interiorPath(parts,key,transfer),null,first.end)
  return {stages:[first,upper],lift,total:upper.end}
}
export function interiorSheets(section){
  return Object.fromEntries(interiorGuides.map(({key,from})=>{
    const {steps,transfer}=byKey.get(key)
    const pages=(list,start,level)=>list.map(([i,name,caption,,to,source],j)=>
      section(name,caption,j?list[j-1][0]:0,i,j?list[j-1][4]:start,to,source||null,level))
    const sheets=pages(steps,from,0)
    if(transfer)sheets.push(...pages(transfer.steps,transfer.from,1))
    return [key,sheets]
  }))
}
