// Route geometry lives with the building. A tour combines named walking
// segments, a source for the venue and a set of stops for both directions.
import {stelleTours} from './stelle-tours.js'
import {gateTours} from './gate-tours.js'
import {greenTours} from './green-tours.js'
import {courtTours} from './conference-tours.js'

const tours=[stelleTours,...courtTours,...greenTours,...gateTours]
const byKey=new Map()
export const interiorGuides=[]
export const interiorSources={}
for(const {group,record,note,starts,routes} of tours){
  for(const [key,[title,detail,view,path,steps,look=key]] of Object.entries(routes)){
    if(byKey.has(key))throw Error('Duplicate indoor walk '+key)
    const [from,code]=starts[view]
    byKey.set(key,{path,steps,code})
    interiorSources[key]=record
    interiorGuides.push({key,title,detail,view,from,group,look,image:key,scenic:true,interior:true,note})
  }
}
export function interiorPath({leg,join},{key}){
  const {path,steps,code}=byKey.get(key)
  const points=join(...path.map(item=>{
    if(typeof item==='string')return leg(item)
    const [name,start,end,reversed]=item
    const path=leg(name).slice(start,end)
    return reversed?path.reverse():path
  }))
  if(steps.at(-1)[0]!==points.length-1)throw Error('Check final stop in '+key)
  return {points,code,signs:steps.map(([i,,text])=>[i,text.split('。')[0]]),back:steps.map(([i,,,text])=>[i,text])}
}
export function interiorSheets(section){
  return Object.fromEntries(interiorGuides.map(({key,from})=>{
    const {steps}=byKey.get(key)
    return [key,steps.map(([i,name,caption,,to,source],j)=>
      section(name,caption,j?steps[j-1][0]:0,i,j?steps[j-1][4]:from,to,source||null))]
  }))
}
