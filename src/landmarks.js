import {universityLibrary} from './library.js'
import {edge as wall,volume,shell,roofPlant,parapet} from './envelope.js'
import {studentTerrace} from './campus-shops.js'
import {site,lowerGrid,signs} from './site.js'

// The two buildings enclose the sunken plaza. Horizontal dimensions below are
// local metres. Floor heights and details are approximations from site photos.
export function drawLandmark(p, kit) {
  const library = p.osmId === 544063811
  if (!library && p.osmId !== 556004687) return false
  if(library)universityLibrary(kit)
  else{
    kit.art.area('Student Centre')
    studentCentre(kit)
  }
  return true
}

// VR 20, 21 and 101. Two inner light courts, large openings towards the
// quadrangle and recessed windows on the lotus-pond side.
function studentCentre(k){
  const s=site(k,lowerGrid,59.45)
  const {post,patch}=s
  const red=0x853c45,ochre=0xe5b142,slate=0x676873,light=0xa7a6a4
  const outer=[ [297.6,-106.1],[298.64,-36.91],[311.1,-40.23],[312.54,-93.45],[345.5,-93.28],[346.51,-105.11] ]
  function bar(P,lo,hi,levels,exceptions=[]){
    const E=shell(s,P,lo,hi,'greyBrick','roof',0xe4e4eb,true)
    for(let i=0;i<E.length;i++){
      const e=E[i]
      if(e.w<4||exceptions.includes(i))continue
      e.windows(Math.max(.12,lo),hi-.19,levels,{bay:1.82,width:.503,height:.683,sill:.167,dep:.194,trim:0x9e9da3})
      for(let j=0;j<levels;j++){
        const z=Math.max(.12,lo)+j*(hi-Math.max(.12,lo))/levels
        e.panel(0,e.w,z,z+.23,0x85858a,.093)
      }
    }
    parapet(s,P,hi,slate,.257,.49)
    return E
  }
  const west=bar(outer,-2.31,26.32,6)
  // The deep west portal is trimmed in yellow, with an inset red screen.
  west[0].panel(20,31,7.83,17.2,0x392f36,.373)
  west[0].bar(20,21.25,7.84,17.25,ochre,.68,.37)
  west[0].panel(20.68,28.32,8.36,16.64,'screen',.418,0xe08572)
  west[0].bar(20,31,7.66,8.21,light,.69,.34)
  bar([[332.03,-93.32],[331.51,-59.31],[343.68,-59.1],[345.6,-93.21]],10.62,26.34,4)
  bar([[332.12,-93.26],[331.74,-83.8],[345,-83.74],[345.45,-93.37]],-1.6,10.63,2)
  bar([[331.74,-76.51],[331.45,-59.36],[343.66,-59.15],[344.52,-76.41]],-1.6,10.64,2)
  const gate=volume(s,334.15,-80.19,4.27,7.41,-1,10.61,0x39323a,'roof')
  gate[2].curtain(.11,10.15,2,2.02,{fins:.122,trim:0xac8f56})
  for(const v of [-76.55,-83.93])post(340.91,v,8.1,.39,-.11,10.64,ochre)
  post(341,-80.26,8.31,7.58,10.12,10.62,ochre,ochre,0,true)
  const east=wall(s,[343.68,-59.1],[346.5,-105.12])
  for(let i=0;i<46;i++){
    const x=22.21+i*.51
    east.bar(x,x+.44,i<18?17.42:21.59,26.4,red,.193,.517)
  }
  east.panel(5.82,11.31,22.13,26.31,ochre,.491)
  east.pane(7.1,10.22,22.17,26.19,0x95949c,.563,2)
  east.bar(34.71,44.46,4.64,14.29,0x413d45,.065,.64)
  east.bar(34.71,44.46,4.59,5.04,0x9e958a,.625,.65)
  // Covered dining loggia: upper wing rests on two separate bars, with
  // visible red perforated enclosure and yellow recessed storefronts.
  bar([[311.03,-40.21],[330.4,-44.96],[343.38,-44.48],[343.72,-59.14],[311.15,-59.42]],16.02,26.34,2)
  post(321.62,-73.12,21.9,39.8,-1.69,9.71,0x4d5357,0x969293)
  post(321.61,-74.73,20.71,8.19,9.67,26.27,red,0x918884)
  post(321.63,-91.73,20.78,3.81,9.65,17.42,red)
  patch(321.5,-84.32,18.42,10.2,'sedum',9.751)
  patch(321.27,-64.81,17.92,10.9,'sedum',9.752)
  post(314.51,-52.24,6.1,17.42,-.86,16.15,red,slate)
  const S=wall(s,[311.19,-43.62],[317.88,-45.22])
  S.panel(0,S.w,0,16.12,'screen',.412,0xdc5968)
  for(let j=0;j<11;j++)S.bar(.612*j,.612*j+.074,.1,16.12,red,.188,.452)
  const face=wall(s,[317.63,-52.09],[343.63,-52.09])
  face.panel(0,26,.08,16.15,ochre)
  for(let i=0;i<10;i++){
    for(let j=0;j<3;j++)face.pane(i*2.59+.26,i*2.59+1.57,.36+j*5.21,4.79+j*5.21,0xe5ebea,.094)
    face.bar(i*2.59+1.68,i*2.59+2.43,.12,15.83,ochre,.26)
  }
  studentTerrace(s,face)
  post(331,-48.24,26.32,8.65,5.06,5.61,light,0xc4bcab,0,true)
  post(330.64,-49.44,26.56,6.53,10.34,10.78,light,0xaeaa9b,0,true)
  for(const x of [318.06,326.87,333.54,343.09])post(x,-45.33,.58,.57,-.73,16.08,0xe0dfd5)
  for(let j=0;j<24;j++)post(336.36+j*.287,-44.83,.136,.62,5.63,15.99,0xb6946b)
  const front=wall(s,[338.88,-43.929],[343.995,-43.929])
  front.bar(.041,5.107,4.913,5.72,light,.398,-.118,light,true)
  front.sign(.106,5.067,4.943,5.617,'Student Centre','',{bg:'#d5d2c9',fg:'#2e363c'},.311)
  // Keep a true opening at the top of the stair. The brick screen sits
  // behind the stringer. The floor, railing and furniture leave an aisle
  // from the last tread to the upper dining room.
  k.passage('Student Centre',s.q(315.6,-37.27,.166),s.q(312,-39.14,.146),s.q(312,-41.73,.146),s.q(312.54,-41.73,.19),
    s.q(321.79,-41.73,5.57),s.q(322.12,-41.73,5.643),s.q(322.12,-49.86,5.644),s.q(323.45,-49.86,5.644))
  for(let i=0;i<29;i++){
    const x=312.71+.32*i
    post(x,-41.73,.332,2.54,.12+i*.184,.394+i*.184,0xb7b2a8,0xd3cabb,0,true)
    post(x-.108,-41.73,.064,2.38,.391+i*.184,.401+i*.184,0xc5a47e)
    if(i%4===0)for(const z of [-42.97,-40.51])
      post(x,z,.064,.062,.17+i*.184,1.4+i*.184,0x53575b)
  }
  for(const z of [-42.97,-40.51]){
    k.quad(s.q(312.71,z,1.4),s.q(321.69,z,6.56),s.q(321.69,z,6.66),s.q(312.71,z,1.5),0x565a5e)
    k.quad(s.q(312.56,z,.13),s.q(321.83,z,5.46),s.q(321.83,z,5.76),s.q(312.56,z,.43),light)
  }
  post(323.126,-42.219,2.591,3.391,5.216,5.627,light,0xd7d3ca,0,true)
  post(321.016,-43.46,1.641,.911,5.242,5.627,light,0xd7d3ca,0,true)
  s.rail([321.79,-40.524],[324.391,-40.524],5.623,1.13,slate,.448)
  s.rail([324.391,-40.524],[324.391,-44.01],5.623,1.13,slate,.448)
  s.rail([320.214,-43.87],[320.214,-43.017],5.63,1.12,slate,.45)
  roofPlant(s,305.32,-68.3,5.58,10.3,26.36,2)
  roofPlant(s,324.83,-99.79,7.6,3.12,26.37)
  patch(329.76,-50.73,18.14,10.37,'sedum',26.395)
  k.flush('Student Centre · light courts, dining galleries and lotus portal')
}
