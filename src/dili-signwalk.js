// Calibrated from the opposite kerb, panorama 69984401. The blue
// souvenir board sits behind the "DIL" part of the free-standing letters.
import {edge,frame,milk} from './envelope.js'
import {signs,pi} from './site.js'
import {beam,column} from './spatial.js'
import {raised} from './cast-type.js'
import {groundcover} from './border.js'
import {flowers} from './horticulture.js'

function fan(s,x,z,h,phase){
  const {k}=s
  for(let i=0;i<18;i++){
    const a=phase+i*2.399,r=.44+1.716*(i/18),spread=.195+.157*Math.sin(a)**2
    const tip=h*(1.02-.42*i/18+.119*Math.sin(2*a))
    const q=(d,w,H)=>s.q(x+Math.cos(a)*d-Math.sin(a)*w,z+Math.sin(a)*d+Math.cos(a)*w,H)
    const stem=q(r*.321,0,.518*tip)
    beam(k,q(.13*r,0,.19),stem,.054,.061,0x607243,.028,.034)
    const middle=t=>q(r*(.321+t*.683),0,tip*(.517+.783*t-.301*t*t))
    for(const j of signs){
      const c=[[0x456837,0x365832],[0x345631,0x63823b],[0x446338,0x487646]][i%3][j>0?1:0]
      for(let m=0;m<6;m++){
        const side=t=>q(r*(.321+t*.683+.031*Math.sin(t*3.14)),spread*j*Math.sin(t*3.14)**.543,
          tip*(.517+.783*t-.301*t*t)-.049*Math.sin(pi*t))
        const t=m/6,T=(m+1)/6
        k.quad(middle(t),side(t),side(T),middle(T),c)
        if(i%4===2&&m===3)k.triangle(middle(t),side(t),side(t+.061),0x8c9e41)
      }
    }
  }
}
function light(s,x,z){
  for(const j of signs)for(const i of signs)
    s.post(x+.104*j,z+.107*i,.042,.046,.164,4.969,0x47464d)
  s.post(x,z,.289,.289,4.881,5.409,0x34353b)
  s.post(x,z,.161,.152,4.841,4.885,0xffedd4)
  s.diffuser(x,z,4.82,.151,.143,5.114,4.853,1.146)
  s.post(x,z,.407,.402,-.134,.362,0x404142)
}
export function signWalk(t){
  // Low clipped islands, interrupted at the walk through the wall
  // lettering. The gaps frame the red heart from across the road.
  for(const [x,z,w,d] of [[20.827,12.612,3.018,1.721],[27.099,11.566,6.862,1.496],
    [34.556,11.541,4.952,1.464],[41.839,11.244,3.522,1.565]]){
    t.post(x,z,w,d,.027,.231,0x978b7b)
    t.post(x,z,w-.111,d-.112,.227,.788,0x365626)
    t.patch(x,z,w-.132,d-.117,'hedge',.799,0xaabb8e)
    groundcover(t,x,z,w-.34,d-.196,.271,Math.floor(10*w),.704)
  }
  for(const [x,z,w,d] of [[22.822,.98,13.495,1.811],[31.557,-1.88,1.317,4.946]]){
    t.post(x,z,w,d,-.067,.413,0x596545,0x546731)
    t.patch(x,z,w,d,'hedge',.433)
    groundcover(t,x,z,w-.162,d-.066,.294,Math.ceil((w+d)*4),.411)
  }
  for(const [x,z,h] of [[19.811,.916,2.241],[23.435,.872,5.662],[27.315,.718,4.038],
    [29.052,.712,5.925],[31.967,.244,4.289],[32.086,-1.112,3.818]])fan(t,x,z,h,x)
  t.patch(34.106,4.323,9.046,2.417,'lawn',.191,0xd7e0be)
  const sign=edge(t,[30.216,4.867],[37.482,4.867])
  raised(sign,'I',.146,.396,.197,.996,.092,.169,0x15459a,0x143677,900)
  raised(sign,'♥',.552,1.512,.174,1.038,.097,.169,0xd71b37,0x9a1426)
  raised(sign,'DILIGENTIA',1.647,7.171,.192,.997,.09,.169,0x163e95,0x0c286c,900)
  t.post(33.896,4.998,7.198,.416,.048,.196,0x897d74,0xbdb7ac)
  const plaque=edge(t,[31.942,4.181],[33.533,4.181])
  column(t,32.737,4.148,.031,.136,2.031,0x6e7071,8)
  t.post(32.737,4.19,.066,.094,1.63,1.929,frame)
  plaque.bar(0,plaque.w,1.708,2.259,0xeae9e3,.058,.032)
  plaque.panel(.013,1.578,1.846,2.249,0x173d89,.111)
  plaque.sign(.068,1.519,1.861,2.241,'我在学勤很想你','',{fg:'#ffffff'},.134)
  // The small print along the bottom edge is illegible.
  for(let i=0;i<14;i++){
    const x=.102+.1*i
    plaque.panel(x,x+(i%3?.057:.083),1.755,1.772,0x868992,.098)
  }
  for(const [x,z] of [[18.588,5.127],[35.449,6.936]])light(t,x,z)
  for(const x of [29.998,37.836]){
    flowers(t,x,4.901,.707,.817,.205,7,[0xae2850,0xcd2769,0xe55481])
  }
  t.k.passage('Diligentia · blue board walk',t.q(19.912,6.217,.158),t.q(31.016,6.22,.163),t.q(32.734,6.23,.158),t.q(34.251,6.23,.157))
  t.k.flush('Diligentia · red heart, blue souvenir sign and palm beds')
}
