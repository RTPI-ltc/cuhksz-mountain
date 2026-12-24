// The wing overlooking the gate steps back over a paved terrace.
// Both ends of its railing can be located in panoramas 181 and 182.
import {site,between} from './site.js'
import {volume,edge} from './envelope.js'
import {beam} from './spatial.js'
import {groundcover} from './border.js'

const ink=0x37383e,metal=0x666970,border=0xc9c4b9
export function gateTerrace(k,s,wing){
  k.art.area('Minerva · gate terrace')
  const {w,d,s:f}=wing
  const base=volume(f,0,0,w-.051,d,-21.273,-.145,'basalt',ink,0xb1afa9)
  const gable=base[2]
  gable.panel(.022,gable.w-.017,-10.22,4.32,'basalt',.712,0x98989b)
  gable.panel(1.517,7.223,.18,3.884,'louver',.755,0x5b5c5e)
  gable.pane(8.97,11.02,.247,3.467,0x7b8284,.764,2)
  gable.panel(13.36,14.605,1.16,2.817,'louver',.752,0x666766)
  gable.bar(.114,gable.w-.114,4.267,4.493,ink,.862,-.04,metal,true)

  // In 189r the dark wall turns below the open upper walk. A recessed
  // horizontal vent band, not the bright window grid of the upper rooms,
  // follows the fence as far as the corner below the north residence.
  const line=[[93.776,27.444],[96.036,26.435],[95.879,16.876],[95.981,-14.794],[102.313,-22.09]]
  for(let j=1;j<line.length;j++){
    const a=line[j-1],b=line[j],e=edge(s,a,b)
    e.panel(0,e.w,-20.497,.091,'basalt',.128,0x8b8c90)
    e.bar(0,e.w,-.258,.131,0x646269,.373,-.027,metal)
    for(let i=.418;i<e.w-1.9;i+=2.882){
      e.panel(i,i+2.437,-5.04,-3.417,'louver',.201,0x525459)
      e.panel(i,i+2.437,-9.151,-7.959,'louver',.201,0x494c52)
      e.bar(i-.043,i+2.517,-5.117,-4.997,0x62605f,.347,.123)
    }
    s.rail(a,b,.14,1.17,0x7d7e7e,1.798)
  }
  const front=base[1]
  front.panel(.32,w-.088,-8.713,-.387,'basalt',.062,0xb8c2bc)
  front.bar(.271,w+.092,-.41,-.181,0x686766,.119,.026)
  for(let i=0;i<4;i++){
    const a=w-12.241+3.077*i
    if(i===0)front.panel(a,a+1.972,-4.451,-.706,'louver',.133,0x505057)
    else{
      front.reveal(a,a+1.834,-4.435,-.592,.164,0x555458,ink,2,.084)
      front.panel(a,a+1.834,-2.077,-1.992,ink,.292)
      front.panel(a+.019,a+1.81,-4.442,-3.567,'louver',.316,0x414145)
    }
    front.bar(a-.352,a-.267,-4.547,-.407,metal,.213,.06)
  }
  // The shadowed bay below the first pair of windows has a pale soffit.
  front.panel(3.514,8.147,-4.436,-.413,0x1f2529,.191)
  front.bar(3.178,8.29,-.519,-.391,0x4a4949,1.263,.144,ink,true)

  const court=site(k,[...s.p(0,0),s.angle],91.76)
  const perimeter=[[65.539,44.399],[66.136,49.258],[69.111,50.727],[74.242,51.462],
    [80.874,54.614],[86.318,44.582]]
  const apron=[...perimeter,[67.172,35.171]]
  court.base(apron,-.703,.062,0x606066,border,true)
  court.fill(apron,'mosaic',.107,0xf4ecde)
  k.region?.(court,apron,[],.107)
  // Two borders follow the change in angle over the pilotis.
  for(let j=1;j<perimeter.length;j++){
    const a=perimeter[j-1],b=perimeter[j]
    court.kerb(a,b,.203,-.607,.183,0x8f8d8b,0xcbc6c3)
    court.rail(a,b,.153,1.196,metal,1.631)
    const dir=Math.atan2(b[1]-a[1],b[0]-a[0])
    court.stripe(k.point(...a,0,-.627,dir),k.point(...b,0,-.627,dir),.171,'granite',.123,0xb5ada6)
    for(let m=0;m<k.dist(a,b)/.186;m++){
      const pt=between(a,b,m*.186/k.dist(a,b))
      court.post(...pt,.034,.031,.158,1.328,0x858384)
    }
    if(j===1)continue
    court.post(a[0]+.125,a[1]-.365,.413,.539,-16.62,-.161,0x57595f)
    beam(k,court.q(...a,-.601),court.q(...b,-.601),.469,.313,0x434449)
  }
  const back=edge(court,[67.22,44.184],[70.212,42.311])
  back.panel(0,back.w,-4.564,4.657,'basalt',.036)
  back.curtain(.161,4.142,1,1.673,{trim:ink,step:2})
  const planter=[[66.008,44.39],[67.771,45.778],[69.654,44.944],[70.627,42.172],[70.232,40.727],[68.66,39.881]]
  court.base(planter,.092,.461,border,0x707239)
  for(let i=0;i<5;i++)groundcover(court,67.416+i*.641,44.693-i*.69,1.26,1.429,.728,12,.394)
  k.flush('Minerva · projecting lower terrace, piers and return of the gate wing')
}
