import {pickupRoutes} from './pickup-routes.js'
import {collegeWalks} from './college-walks.js'
import {randomStream} from './random.js'
import { surroundings,stadiumIds,skyline } from './surroundings.js'
import { colleges } from './colleges.js'
import { yard } from './yard.js'
import { entrance } from './diligentia.js'
import { drawLandmark } from './landmarks.js'
import { street } from './street.js'
import { athletics } from './athletics.js'
import * as T from 'three'
import { westCampus,westIds } from './research.js'
import { original,originalGardens,isOriginal } from './west.js'
import { shawTower,shawCourts,isShaw } from './shaw.js'
import { east,eastIds } from './east.js'
import { teaching,teachingIds } from './teaching.js'
import { quadrangle,quadIds } from './quad.js'
import { hillside } from './hillside.js'
import { administration } from './admin.js'
import { avenue } from './avenue.js'
import { lakesideCampus } from './lakeside-campus.js'
import { boulevards } from './boulevards.js'
import { paving } from './paving.js'
import { bridges } from './bridges.js'
import { ridges } from './ridges.js'
import { fairy } from './fairy.js'
import { musicCollege } from './music-college.js'
import { musicPlaza } from './music-plaza.js'
import { musicCanopy } from './music-canopy.js'
import { musicHalls as concertBuildings } from './music-halls.js'
import { service } from './service.js'
import { faculty } from './faculty.js'
import { northernCampus } from './north.js'
import { ling } from './ling.js'
import { gardenColleges } from './residences.js'
import { paintRoads } from './road-paint.js'
import { upperStreets } from './streetscape.js'
import { universiade } from './universiade.js'
import { finishes } from './finishes.js'

const pi=Math.PI, cos=Math.cos, sin=Math.sin
const cream=0xe5ded0, stone=0xb2ad9e, dark=0x444b51, brass=0xc08d53, glass=0x486676
const point=(x,z,u,v,a)=>[x+u*cos(a)-v*sin(a),z+u*sin(a)+v*cos(a)]
const rect=(x,z,w,d,a=0)=>[[-w,-d],[-w,d],[w,d],[w,-d]].map(([u,v])=>point(x,z,u/2,v/2,a))
const oval=(x,z,w,d,a,n=40)=>Array.from({length:n},(_,i)=>point(x,z,w*cos(i*2*pi/n),-d*sin(i*2*pi/n),a))
const mid=pts=>pts.reduce(([x,z],[a,b])=>[x+a/pts.length,z+b/pts.length],[0,0])
const dist=([x,z],[a,b])=>Math.hypot(x-a,z-b)
const lift=([x,z],h)=>[x,h,z]
const ring=pts=>T.ShapeUtils.isClockWise(pts.map(p=>new T.Vector2(...p)))?pts:pts.slice().reverse()

export function architecture(model,items,roads,at,trees,ride=false,clear=()=>true,plant=()=>{}) {
  const colors=new Map()
  let pos=[],rgb=[],idx=[]
  const standard=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  function vertex(p,c){
    if(!colors.has(c))colors.set(c,new T.Color(c))
    pos.push(...p)
    const {r,g,b}=colors.get(c)
    rgb.push(r,g,b)
  }
  function triangle(a,b,c,color){
    const k=pos.length/3
    vertex(a,color);vertex(b,color);vertex(c,color)
    idx.push(k,k+1,k+2)
  }
  function quad(a,b,c,d,color){
    const k=pos.length/3
    vertex(a,color);vertex(b,color);vertex(c,color);vertex(d,color)
    idx.push(k,k+1,k+2,k,k+2,k+3)
  }
  // Weld neighbouring samples on a continuous surface so small sculptures
  // and turned details keep their curvature in both the web and GLB meshes.
  function revolved(rows,sides,sample){
    const first=pos.length/3
    for(let i=0;i<=rows;i++)for(let j=0;j<sides;j++){
      const [point,tint]=sample(i,j*Math.PI*2/sides)
      vertex(point,tint)
      if(!i)continue
      const a=first+(i-1)*sides+j,b=first+(i-1)*sides+(j+1)%sides
      idx.push(a,b,b+sides,a,b+sides,a+sides)
    }
  }
  // Convex planar rings have a known winding. A fan keeps a tabletop
  // indexed and its edge sharp without a second triangulation pass.
  function disc(pts,c){
    const start=pos.length/3
    for(const p of pts)vertex(p,c)
    for(let i=1;i<pts.length-1;i++)idx.push(start,start+i,start+i+1)
  }
  function cap(pts,y,color,reverse=false) {
    const k=pos.length/3
    for(const p of pts)vertex(lift(p,y),color)
    const faces=T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(...p)),[])
    for(const [a,b,c] of faces)idx.push(k+a,k+(reverse?b:c),k+(reverse?c:b))
  }
  function sides(poly,lo,hi,c,upper=poly){
    for(let i=0,j=poly.length-1;i<poly.length;j=i++)
      quad(lift(poly[j],lo),lift(poly[i],lo),lift(upper[i],hi),lift(upper[j],hi),c)
  }
  function block(pts,lo,hi,c,top=c,bottom=false) {
    sides(pts,lo,hi,c)
    cap(pts,hi,top)
    if(bottom)cap(pts,lo,c,true)
  }
  // Only the offline map audit needs the unmerged support footprints.
  let anchors=0
  if(model.surfaceAudit){model.struts=[];model.masses=[]}
  function box(x,z,w,d,a,lo,hi,c,top=c,bottom=false){
    if(model.surfaceAudit&&Math.min(w,d)>.188){
      const member={x,z,w,d,a,lo,hi,bottom}
      if(Math.max(w,d)<2.85&&hi-lo>=1.681)model.struts.push(member)
      if(Math.min(w,d)>.319&&hi-lo>.17)model.masses.push(member)
    }
    block(rect(x,z,w,d,a),lo,hi,c,top,bottom)
  }
  function line(a,b,w,lo,hi,c) {
    box(...mid([a,b]),dist(a,b)+.04,w,Math.atan2(b[1]-a[1],b[0]-a[0]),lo,hi,c)
  }
  function flush(name,cast=true,material=standard){
    if(!pos.length)return
    if(model.surfaceAudit)for(;anchors<model.struts.length;anchors++)model.struts[anchors].name=name
    const geo=new T.BufferGeometry()
    geo.setIndex(idx)
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    geo.computeVertexNormals()
    const mesh=new T.Mesh(geo,material)
    mesh.name=name
    mesh.castShadow=cast
    mesh.receiveShadow=true
    model.add(mesh)
    pos=[];rgb=[];idx=[]
    return mesh
  }
  const art=finishes(model)
  // Survey the actual paths in the outdoor regression suite. Keeping
  // the anchors next to the geometry prevents route definitions drifting.
  model.walks=[]
  model.swingDoors=[]
  model.lifts=[]
  model.pickups=new Map()
  if(ride||model.people||model.surfaceAudit){model.seats=[];model.staff=[]}
  if(model.surfaceAudit)model.chairs=[]
  model.thresholds=[]
  const threshold=(p,angle,width)=>model.thresholds.push({p,angle,width})
  const passage=(name,...points)=>model.walks.push({name,points})
  // The fixtures are one additional emissive batch. Only the offline
  // lighting pass retains their positions and photometric approximations.
  const lights=[]
  if(model.surfaceAudit)model.sources=[]
  const fixture=(center,pts,radius,drop,strength)=>{
    if(pts)lights.push(pts)
    if(model.surfaceAudit&&strength>0)model.sources.push({center,radius,drop,strength,warmth:art.warmth})
  }
  const kit={swingDoors:model.swingDoors,chairs:model.chairs,seats:model.seats,staff:model.staff,lifts:model.lifts,pickups:model.pickups,handovers:new Map(),markings:{roads:[],gaps:[]},fixture,passage,threshold,triangle,disc,revolved,art,ride,plant,clear,at,point,rect,oval,ring,mid,dist,lift,cap,sides,block,box,line,quad,random:randomStream(2977),cream,stone,glass,brass,dark,flush,trees}
  if(model.surfaceAudit){
    model.spans=[]
    model.rooms=[]
    model.indoorBeds=[]
    kit.indoorBed=(s,x,z,w,d,h)=>model.indoorBeds.push({
      corners:rect(...s.p(x,z),w,d,s.angle),y:s.y(x,z)+h
    })
    kit.region=(s,P,holes,h)=>{
      const path=L=>L.map(a=>s.p(...a))
      model.rooms.push({landscaped:!!s.landscaped,outer:path(P),holes:holes.map(path),y:s.y(...P[0])+h})
    }
    kit.span=(s,kind,x,z,w,d,a=0,h=0)=>{
      const p=s.p(x,z)
      model.spans.push({kind,x:p[0],z:p[1],y:s.y(x,z)+h,corners:rect(...p,w,d,a+s.angle)})
    }
  }
  const zone=seed=>({...kit,random:randomStream(seed)})
  function build(p) {
    const {zone,osmId:id,name}=p
    if([544063815,544131073,544131074,1204078532,1204078533,1204078534].includes(id))return
    if(zone==='context'){
      if(!stadiumIds.has(id))surroundings(kit,p)
      return
    }
    if(westIds.has(id)||zone==='upper'||zone==='music')return
    if(isOriginal(p))return original(kit,p)
    if(isShaw(p)){kit.art.area('Shaw College');return shawTower(kit,p)}
    if(quadIds.has(id)||teachingIds.has(id)||eastIds.has(id)||['会议楼II','会议楼连廊'].includes(name))return
    if(id===556004689)return administration(kit)
    if(!drawLandmark(p,kit))throw new Error('No campus envelope for '+name+' '+id)
  }
  skyline(kit,items.filter(p=>p.background))
  for(const p of items.filter(p=>p.kind==='building'&&!p.background)){
    build(p)
    flush(p.name||p.type+' '+p.osmId)
  }
  // Reservoir, reflecting pools and ponds, with horizontal planes and a soft edge.
  for (const p of items.filter(p=>p.kind==='water')){
    if(p.zone==='lower'&&p.type==='reflecting_pool')continue
    if(p.osmId===1202300523)continue
    if(p.osmId===51194164){fairy(zone(2977),p.pts,roads);continue}
    cap(p.pts,at(...mid(p.pts))+.36,0x6aa8ac)
    flush(p.name||'Pond',false,new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,specular:0x567776,shininess:13}))
  }
  entrance(model,zone(24014306))
  yard(model,zone(2661195317),items)
  athletics(zone(3588946603),items)
  const park=street(zone(1210123708),items,roads)
  bridges(zone(1210123707),roads)
  colleges(zone(1437788906),items)
  kit.art.area('Shaw College')
  shawCourts(zone(1437788907))
  originalGardens(zone(1437788905))
  avenue(zone(224342527))
  quadrangle(zone(224342528))
  hillside(zone(224342526))
  teaching(zone(54215113))
  east(zone(54215114))
  westCampus(zone(54215112))
  upperStreets(zone(3220854749),roads)
  gardenColleges(zone(3220854748),items)
  ling(zone(2365983235))
  northernCampus(zone(2365983236),items,roads)
  faculty(zone(2365983237))
  service(zone(2365983238),items,roads)
  concertBuildings(zone(2365983239))
  musicCanopy(zone(2365983240))
  musicPlaza(zone(2365983241))
  musicCollege(zone(2365983242),items)
  lakesideCampus(zone(2365983234),roads)
  ridges(zone(1939514653),items,roads)
  paving(zone(2081790351),roads)
  boulevards(zone(2081790352),roads)
  universiade(zone(1381327))
  paintRoads(kit)
  for(const pts of lights)disc(pts,0xfff3da)
  flush('Interior · ceiling diffusers',false,new T.MeshLambertMaterial({
    side:T.DoubleSide,vertexColors:true,emissive:0xfff8dc,emissiveIntensity:.82
  }))
  pickupRoutes(model,kit)
  collegeWalks(model,kit)
  art.finish()
  park(model)
}
