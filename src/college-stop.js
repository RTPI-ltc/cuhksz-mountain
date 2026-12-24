// The two shelters serve one stop. Both roundels say 书院站 in the
// street panoramas (187 left and 186 right). No current times are implied.
import {edge,frame,milk} from './envelope.js'
import {signs,pi} from './site.js'
import {column} from './spatial.js'
const plum=0x73315b
function poles(s,x,z,w=1.73,h=.985){
  column(s,x,z,.032,.078,h,frame,9)
  column(s,x,z,.147,.078,.207,frame,11,.133)
  column(s,x,z,.052,h-.145,h+.025,0x302e36,9)
  if(w)s.post(x+w*.5,z,w,.022,h-.142,h-.071,0xa11c34)
}
export function collegeStop(s,w,muse){
  const x=-w-.957,z=.566
  const {post,k,q}=s
  column(s,x,z,.055,.023,3.386,plum)
  post(x,z,.587,.372,1.451,2.642,plum)
  const front=edge(s,[x-.288,z],[x+.288,z])
  const back=edge(s,[x+.288,z],[x-.288,z])
  const p=(a,r,d)=>q(x+r*Math.cos(a),z+d,3.479+r*Math.sin(a))
  for(let j=0;j<32;j++){
    const a=j*pi/16,b=a+pi/16
    k.quad(p(a,.324,-.158),p(a,.324,.158),p(b,.324,.158),p(b,.324,-.158),plum)
    for(const i of signs){
      k.quad(p(a,.324,.158*i),p(b,.324,.158*i),p(b,.294,.162*i),p(a,.294,.162*i),plum)
      k.triangle(p(a,.294,.162*i),p(b,.294,.162*i),p(a,0,.162*i),0xeee9e4)
    }
  }
  for(const e of [front,back]){
    e.sign(.058,.522,3.361,3.598,'书院站','College Bus Station',{fg:'#532547'},.177)
    e.panel(.034,.542,1.494,2.604,0xefe8db,.196)
    e.panel(.246,.278,1.566,2.569,plum,.213)
    for(let j=0;j<9;j++){
      const y=1.596+j*.111
      e.panel(.093,.195,y,y+.053,j%3===1?0xaa979b:0x6e6060,.216)
      e.panel(.329,j%4?.501:.465,y,y+.017,0x8e7672,.216)
      e.panel(.326,.427,y+.031,y+.048,0xab8f8f,.216)
    }
  }
  if(muse){
    for(let i=0;i<3;i++)poles(s,-w+.033+1.934*i,1.097,i===2?0:1.934,1.114)
    for(let i=0;i<=3;i++)poles(s,-w+1.046+i*2.036,-.956,i===3?0:2.036,1.055)
    post(x+.751,.391,.069,.081,.138,1.355,frame)
    const notice=edge(s,[x+.36,.397],[x+1.149,.397])
    notice.bar(0,.786,1.041,1.963,plum,.067,-.03)
    for(let i=0;i<10;i++)notice.panel(i===0?.168:.082,i%3?.681:.61,1.273+i*.061,1.285+i*.061,milk,.05)
    notice.panel(.064,.708,1.158,1.172,0xd1afb8,.051)
    for(const x of [-6.284,-2.079,2.187,6.345])post(x,0,.142,2.948,2.937,3.109,milk)
    k.passage('College Bus Station · Muse shelter',q(-w+.815,.574,.24),q(-w*.61,.574,.24),q(2.527,.574,.24),q(w-.671,.574,.24))
  }else{
    for(const i of signs)s.bench(i*w*.443,-.869)
  }
}
