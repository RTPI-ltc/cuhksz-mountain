// A recessed counter instead of a shop window. Campus panorama 159.
// Offsets here are relative to the front edge of the covered corridor.
import {symposium} from './symposium.js'
import {pi,arc} from './site.js'
import {volume,edge,frame,metal} from './envelope.js'
import {column} from './spatial.js'
const milkGlass=0xebe9d9,black=0x28262a,cream=0xf8f2e1

export function supplies(s){
  const {post,base}=s
  // Espresso machine, drip tray, grinder, cups and point-of-sale terminal.
  post(.87,-.391,1.138,.63,1.211,1.992,0x757471,0x575452)
  post(.87,-.062,1.087,.092,1.516,1.912,metal)
  post(.875,.013,1.092,.187,1.249,1.31,frame)
  for(let j=0;j<3;j++){
    const x=.51+j*.361
    post(x,.027,.28,.28,1.506,1.58,0x393131)
    post(x,.051,.158,.021,1.723,1.83,black)
    post(x,-.237,.045,.375,1.735,1.88,0xaca59c)
    column(s,x,.053,.055,1.314,1.464,cream,8,.073)
    base(arc(x,.053,.069,.069,0,2*pi,8),1.458,1.468,0x633111)
  }
  for(let j=0;j<7;j++){
    const x=.397+.156*j
    post(x,-.011,.069,.023,1.621,1.667,j%2?metal:black)
    post(x,-.023,.053,.023,1.63,1.643,j%3?0xb7bdac:0x94a977)
    post(x,-.491,.128,.063,1.989,2.025,metal)
    column(s,x,-.427,.059,2.023,2.111,cream,9,.068)
    column(s,x,-.427,.069,2.105,2.123,0xf4e9de,9)
  }
  post(.81,-.006,.257,.027,1.854,1.908,0x292520)
  post(.051,-.154,.219,.024,1.728,1.832,0x322321)
  post(.047,-.132,.134,.027,1.764,1.787,0x7c9b5f)
  post(.06,-.37,.285,.42,1.192,1.773,black)
  column(s,.057,-.32,.058,1.749,2.14,0x4b3123,8,.163)
  base(arc(.057,-.32,.169,.169,0,pi*2,10),2.128,2.18,black)
  post(-1.423,-.27,.31,.252,1.187,1.54,frame)
  post(-1.44,-.22,.558,.067,1.413,1.762,black)
  post(-1.44,-.179,.498,.027,1.47,1.729,0xd7c2a0)
  for(let i=0;i<4;i++){
    const x=-.91+.186*i,h=1.371+i*.033
    column(s,x,-.153,.065,1.209,h,cream,9,.081)
    base(arc(x,-.153,.083,.083,0,2*pi,9),h-.015,h+.021,i%2?milkGlass:black)
  }
}
export function redLobby(s){
  volume(s,777.24,57.9,37.4,11.94,-2.64,5.73,'redBrick','roof')
  volume(s,785.372,50.135,21.136,3.646,-2.65,5.72,'redBrick','roof')
  volume(s,763.191,50.129,9.303,3.641,-2.66,5.721,'redBrick','roof')
  volume(s,771.174,50.127,7.79,3.644,3.951,5.72,'redBrick','roof')
  const e=edge(s,[795.94,48.31],[758.54,48.31])
  e.door(14.96,7.61,3.87,.225,6)
  e.sign(3.25,10.97,2.28,3.76,'教学综合楼 D','Teaching Complex D',{fg:'#f6eddf'})
  symposium(e,supplies)
}
