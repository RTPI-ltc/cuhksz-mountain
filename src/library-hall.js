// North study hall and the bridge below the tall stacks. Third floor.
import {pi} from './site.js'
import {milk,metal} from './envelope.js'
import {inside} from './library-plan.js'
import {pot} from './sports-fixtures.js'
import {column} from './spatial.js'
import {shelf} from './library-fixtures.js'
import {oakDesk} from './library-seats.js'
import {groupRoom} from './library-commons.js'
const ivory=0xfffcf1,chestnut=0x8d512c,oak=0xae7746,alder=0xc7935b

function casework(s,marker=false){
  const n=marker?16:6
  const w=.85,l=n*w/2
  const {q,k}=s
  // Three rows of open cubbies for potted plants and display titles.
  for(let i=0;i<n;i++){
    const x=(i+.5)*w-l
    if(i===10||i===11)continue
    s.post(x,0,w,.248,.014,3.058,chestnut)
    for(let j=0;j<7;j++){
      const y=.197+j*.397
      s.post(x,.214,w+.012,.387,y,y+.034,oak,alder)
      if(j===5||j===6){
        if((i+j)%3===0)pot(inside(s,x,.216,y+.037),0,0,.247)
      }else if((i*6+j*17)%13<4){
        const a=x-.367,b=x+.362
        k.art.put('stacks',[q(a,.203,y+.039),q(b,.203,y+.039),q(b,.203,y+.376),q(a,.203,y+.376)],
          [[0,0],[.5,0],[.5,.2],[0,.2]],0xf7ebd8)
      }
    }
  }
  for(let i=0;i<=n;i++)if(i!==11)s.post(i*w-l,.209,.043,.423,.022,3.011,oak)
  s.post(0,.099,l*2+.103,.581,2.987,3.126,oak)
  if(marker){
    s.post(-2.197,.398,3.319,.162,2.508,2.979,0x81482a)
    s.sign([-3.778,.486],[-.616,.486],2.557,2.927,'Reference Books','',
      {fg:'#fffbeb',bg:'#875131',font:'600'})
    // A doorway and the recessed black display at the right-hand end.
    s.post(2.564,0,1.726,.372,2.316,3.008,alder)
    s.post(2.554,-.538,1.784,.193,.014,2.336,0xe8e8df)
    s.post(2.539,.192,.391,.084,2.374,2.53,0x164a36)
    s.post(4.836,.467,1.851,.154,1.137,2.482,oak)
    s.post(4.836,.566,1.727,.095,1.241,2.389,0x252328)
  }
}

function studyLights(g){
  // Different fixtures along and across the main aisle.
  g.post(414.819,-88.57,22.852,24.761,3.162,3.276,0xf2eada,ivory,0,true)
  for(let j=0;j<6;j++)for(let i=0;i<9;i++){
    const x=405.122+i*2.316,z=-78.714-j*3.673
    const strip=i>2&&i<6
    g.post(x,z,strip?.101:1.177,strip?1.544:.282,3.12,3.164,0xbab6a8,ivory,0,true)
    g.diffuser(x,z,3.118,strip?.069:1.123,strip?1.474:.214,3.348,4.782,1.248)
    if((i+j)%3===0){
      g.post(x-.844,z,.193,1.021,3.146,3.169,0x84786c,metal,0,true)
      for(let m=-4;m<=4;m++)g.post(x-.844,z+m*.113,.163,.026,3.133,3.149,0x4f4a45,milk,0,true)
    }
  }
  for(const z of [-84.407,-87.901]){
    for(let j=0;j<6;j++){
      const x=404.366+j*3.58
      g.diffuser(x,z,3.119,.726,.191,3.172,4.142,.892)
    }
  }
}

export function rearReading(g,panes){
  // The four glazed doors of each island face the reading side.
  for(let i=0;i<4;i++){
    groupRoom(g,panes,407.616+i*3.321,-73.044,3.321,4.436,301+i,pi)
    groupRoom(g,panes,426.149+i*3.198,-70.812,3.198,3.661,305+i,pi)
  }
  g.post(412.549,-73.045,13.398,4.541,2.977,3.487,0xf4f1e7,ivory,0,true)
  g.post(431.706,-70.813,12.822,3.814,2.977,3.488,0xf4f1e7,ivory,0,true)
  g.post(429.525,-68.869,3.708,.093,.65,2.486,0xb59359)
  const wallArt=inside(g,429.525,-68.781)
  const img=g.k.art.illustration('Library · lakeside landscape',512,240,(c,w,h)=>{
    const sky=c.createLinearGradient(0,0,0,h)
    sky.addColorStop(0,'#669bab');sky.addColorStop(.4,'#f4e1b8')
    sky.addColorStop(.56,'#a79952');sky.addColorStop(1,'#234d41')
    c.fillStyle=sky;c.fillRect(0,0,w,h)
    for(let i=0;i<7;i++){
      c.fillStyle=['#a3b5a3','#77967e','#60715d','#546458','#364c42','#223438','#142f2d'][i]
      c.beginPath();c.moveTo(0,h)
      for(let x=0;x<=w;x+=4)c.lineTo(x,94+i*22+16*Math.sin(i*.81+x*.024)+11*Math.cos(x*.049+i*.113)+3*Math.sin(i*x*.33))
      c.lineTo(w,h);c.fill()
    }
  })
  img([[-1.779,.742],[1.779,.742],[1.779,2.389],[-1.779,2.389]].map(([u,h])=>wallArt.q(u,0,h)))
  casework(inside(g,403.912,-86.006,0,-pi/2),true)
  casework(inside(g,425.172,-83.441,0,pi/2))
  shelf(g,[424.628,-99.73],[424.628,-87.483],8,.499)
  shelf(g,[404.379,-95.221],[404.379,-99.491],7,.48)
  // Textured carpet tiles line the central aisle and turn at the
  // transverse path. Lime squares are individual inlays in the carpet.
  g.patch(414.619,-87.141,21.493,24.14,'studyCarpet',.023,0xffedd8)
  for(const [u,v] of [[414.12,-88.971],[414.71,-90.151],[413.53,-90.744],[415.893,-91.337],
    [414.12,-92.516],[416.483,-93.11],[412.94,-93.11],[414.71,-94.286],[414.12,-96.058]]){
    g.patch(u,v,.589,.589,'studyCarpet',.029,0xe2efa4)
    g.patch(u,v,.586,.587,0xb7bd52,.032)
  }
  studyLights(g)
  for(const x of [407.11,409.894,412.587,415.853,418.563,421.28]){
    for(const z of [-98.241,-95.024,-91.804,-88.582,-83.489,-80.269]){
      if((x===418.563||x===421.28)&&z===-95.024)continue
      oakDesk(g,x,z,3.111,pi/2,3,1.34)
    }
  }
  for(const [x,z] of [[405.628,-78.779],[405.56,-93.726],[419.973,-95.023],[420.337,-76.371]]){
    column(g,x,z,.426,.002,3.704,0xd7d1c3,18)
    column(g,x,z,.441,.017,.102,0xbfb5a6,16)
  }
  for(const x of [408.416,412.437,416.862,421.31])pot(g,x,-100.522,1.079)
  const route=g.k.passage
  route('Library · 3F study aisle',g.q(422.73,-77.539),g.q(414.219,-77.245),g.q(414.217,-85.866),
    g.q(414.216,-99.863))
  route('Library · 3F reference books',g.q(405.138,-85.974),g.q(414.217,-85.866),g.q(423.653,-85.97))
  g.k.flush('University Library · north study hall and reference books')
}
