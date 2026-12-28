// Steel and birch furniture shared by the second-floor classrooms.
import {room} from './community-rooms.js'
import {signs} from './site.js'
import {metal} from './envelope.js'
import {column,beam} from './spatial.js'
import {ink,ivory,snow,timber,partition,panelLight,tileGrid,vent,windows} from './muse-common.js'
import {pot} from './sports-fixtures.js'
import {bolster} from './harmonia-rooms.js'
export const birch=0xe0b570,paint=0xe7edef,blue=0xb4c8df,trim=0x89867e,slate=0x373a3e
export const plain=(s,x,z,X,Z,H,c=paint)=>partition(s,x,z,X,Z,c,H,trim)
export function railWindow(s,id,x,z,X,Z,points,H,sill=.097,rail=1.065,bars=true,header=0){
  const e=windows(s,id,x,z,X,Z,points,[],{sill,head:H-.074,top:header,H,rail})
  if(bars){
    const t=e.l
    const count=Math.ceil(e.w/.138)
    for(let i=0;i<=count;i++){
      const u=.055+i*(e.w-.11)/count
      const r=i%10===0?.033:.018
      t.post(u,.112,r,r,sill+.011,rail-.008,0x4e5256)
    }
    e.bar(.012,e.w-.013,sill+.065,sill+.103,0x53565a,.055,.08)
    e.bar(.012,e.w-.015,rail-.023,rail+.024,0x33383b,.133,.054)
  }
  return e
}
export function rowLights(s,L,R,F,B,H,us,vs,V=[]){
  tileGrid(s,L,R,F,B,us[0],vs[0],H)
  for(const x of us)for(const z of vs)panelLight(s,x,z,H,.553,.563)
  for(const [x,z,w] of V)vent(s,x,z,H,w)
}
export function mapleDesk(s,x,z,w,d,a=0){
  const t=room(s,x,z,a),{q,post,k}=t
  k.span?.(s,'desk',x,z,w,d)
  post(0,0,w,d,.721,.765,ivory,snow,0,true)
  for(const i of signs)for(const j of signs){
    const X=i*(w/2-.107),Z=j*(d/2-.123)
    beam(k,q(X,Z,.734),q(X+.057*i,Z+.061*j,.049),.068,.064,0xc49a62,.043,.045)
    column(t,X+.057*i,Z+.061*j,.039,.019,.049,ink,8)
  }
}
export function stonePot(s,x,z,h=.46){
  pot(room(s,x,z,0,.768),0,0,h)
}
export function highSeat(s,x,z,a=0,colour=snow){
  const t=room(s,x,z,a),{k,q}=t
  for(const i of signs)for(const j of signs){
    beam(k,q(i*.194,j*.209,.024),q(i*.123,j*.156,.73),.051,.04,timber,.035,.032)
    if(i===1)beam(k,q(.17,j*.174,.264),q(-.17,j*.174,.264),.021,.018,metal)
    if(j===1)beam(k,q(i*.173,.182,.262),q(i*.173,-.18,.262),.021,.021,metal)
  }
  bolster(t,0,0,.468,.389,.739,.084,colour,.116)
  for(const i of signs)beam(k,q(i*.174,.11,.745),q(i*.187,.201,.911),.038,.029,colour)
  bolster(t,0,.189,.439,.071,.879,.152,colour,.06)
}
export function waste(s,x,z,H=.512){
  const {post}=s
  post(x,z,.298,.288,.022,H,0x65727b)
  post(x,z,.334,.326,H-.118,H-.046,0x848f93)
  post(x,z,.347,.336,H-.044,H+.018,0x515b62)
  post(x,z,.309,.278,H+.018,H+.049,0x979c9e)
}
export function bulletin(e,x,y=1.512,w=.32){
  e.bar(x-w/2,x+w/2,y-.234,y+.248,ivory,.014,.071)
  for(const h of [y+.212,y-.203])e.panel(x-w/2+.028,x+w/2-.026,h,h+.027,0xa6372e,.09)
  e.panel(x-w/2+.043,x+w/2-.04,y+.115,y+.171,0x487275,.09)
  for(let i=0;i<7;i++)e.panel(x-w/2+.053,x+w/2-.053-.033*(i%3),y-.146+i*.032,y-.138+i*.032,0x717674,.093)
  e.panel(x-.071,x+.071,y-.196,y-.159,0x38506b,.093)
}
export function casework(s,x,z,w,h,a=0,fill=.406){
  const t=room(s,x,z,a),{post}=t,N=Math.ceil(w/.789),pitch=w/N
  const c=0xd9ba89
  post(0,-.17,w,.027,.012,h,c)
  post(0,-.004,w,.351,.02,.102,0xb99864,c)
  for(let i=0;i<=N;i++)post(i*pitch-w/2,0,.039,.352,.087,h,c,ivory)
  const tones=[ink,0x747e7f,0x8aa698,0x803a2c,0xd9e1e4,0x33528a,0xefeac9]
  const rows=Math.round((h-.108)/.327)
  for(let j=0;j<=rows;j++){
    const y=.105+j*(h-.112)/rows
    post(0,0,w,.349,y-.018,y+.018,c,0xf1d9b6,0,true)
    if(j===rows)break
    for(let i=0;i<N;i++){
      const u=i*pitch-w/2+.051,n=i*37+j*11
      if(Math.abs(Math.cos(n*2.626))>fill)continue
      const count=Math.floor((pitch-.122)/.041*(.649+.273*Math.sin(n)))
      for(let r=0;r<count;r++){
        const height=.236+.043*Math.sin(r*1.04+n),X=u+r*.041
        post(X,.028,.038,.208,y+.019,y+height,tones[(n+r*17)%7])
        post(X,.134,.023,.006,y+.081,y+.098,ivory)
      }
    }
  }
}
