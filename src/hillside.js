// Library service road and its hillside retaining wall. Frame +u is
// towards the east gate. The bend at the Administration Building and
// the west end of the road join the same alignment in paving.js.
import {site,lowerGrid,pi,arc,signs} from './site.js'
import {edge,concrete,frame,milk,metal,shell} from './envelope.js'
import {beam,column} from './spatial.js'
import {rearPodium} from './library-plan.js'
import {libraryRoad} from './library-drive.js'
import {hillsideArt,cornerArt} from './hillside-art.js'

function bank(s,g){
  const {k,q}=s
  const left=389.41,joint=491.53,right=535.792,first=429.1,last=528.183,w=1.33
  const point=(x,t,h=0)=>q(x,-4.43-7.13*t,.231+6.12*t+h)
  const finish=x=>x<joint?'Hillside · mural':'Hillside · books and waves'
  const UV=a=>(x,t)=>[a<joint?(x-left)/(joint-left):(x-joint)/(right-joint),t]
  k.art.illustration(finish(first),4096,384,hillsideArt)
  k.art.illustration(finish(last),1792,384,cornerArt)
  for(const [a,b] of [[left,first-w/2],[first+w/2,joint],[joint,last-w/2],[last+w/2,right]]){
    const key=finish(a),uv=UV(a)
    const count=Math.round((b-a)/4.1)
    for(let i=0;i<count;i++){
      const u=a+(b-a)*i/count,v=a+(b-a)*(i+1)/count
      k.art.put(key,[point(u,0),point(v,0),point(v,1),point(u,1)],
        [uv(u,0),uv(v,0),uv(v,1),uv(u,1)],0xffffff,undefined,false)
      k.quad(point(u,0,-.29),point(v,0,-.29),point(v,0),point(u,0),0xbab4a5)
      k.quad(point(u,1),point(v,1),q(v,-12.4,6.413),q(u,-12.4,6.413),0x99998d)
      k.quad(q(u,-12.4,6.413),q(v,-12.4,6.413),q(v,-12.4,.72),q(u,-12.4,.72),0x6f6858)
      if(i)k.quad(point(u,0,.015),point(u+.027,0,.015),point(u+.027,1,.015),point(u,1,.015),0x829496)
      const rim=[q(u,-11.97,6.352),q(v,-11.97,6.352),g.q(v,-15.81,.06),g.q(u,-15.81,.06)]
      k.art.put('hedge',rim,[[0,0],[1,0],[1,1],[0,1]],0xe1eda1)
      for(const f of [0,1]){
        const y=7.24+f*.44
        const pts=[q(u,-11.94-f*.72,6.22),q(v,-11.94-f*.72,6.22),
                   q(v,-12.3-f*.72,y),q(u,-12.3-f*.72,y)]
        k.art.put('hedge',pts,[[0,0],[1.52,0],[1.52,.53],[0,.53]],f?0xd6e976:0xb5d572,undefined,false)
      }
      for(let n=0;n<10;n++){
        const a=u+(v-u)*(n+1)/10
        const p=point(a,1,.061)
        const x=-12.27-k.random()*1.76
        const r=.63+k.random()*.51,y=6.49+k.random()*1.4
        for(const j of signs)k.art.put('sprig',[p,q(a+j*r,x,6.16),q(a+j*r,x-.21,y),q(a,-12.12,y)],
          [[0,0],[1,0],[1,1],[0,1]],n%3?0xc5d076:0x95a64a,undefined,false)
        if(n%3!==1)for(let j=0;j<3;j++){
          const h=y-.38*k.random(),d=a+k.random()*.51,z=x+.71
          k.triangle(q(d-.175,z,h-.18),q(d+.134,z,h-.17),q(d,z+.137,h+.121),[0xc6364d,0xee5976,0xf08395][j])
        }
      }
    }
    for(const x of [a,b]){
      if(x===joint)continue
      k.quad(point(x,0),point(x,1),q(x,-11.56,-.22),q(x,-4.43,-.22),0x9d9a8e)
      if(x!==left&&x!==right)continue
      const X=x+(x===left?-10.31:10.31)
      for(let j=0;j<8;j++){
        const A=point(x,j/8),B=point(x,(j+1)/8)
        const t=g.q(X,-4.43-7.13*j/8,.058),T=g.q(X,-4.43-7.13*(j+1)/8,.058)
        k.art.put('lawn',[A,t,T,B],[[0,0],[1.5,0],[1.5,.37],[0,.37]],0xe4ea92)
      }
    }
  }
  for(const stair of [first,last])for(let i=0;i<29;i++){
    const key=finish(stair),uv=UV(stair)
    const t=i/29,T=(i+1)/29,offset=6.12/29
    const a=stair-w*.5,b=a+w
    k.art.put(key,[point(a,t),point(b,t),point(b,t,offset),point(a,t,offset)],
      [uv(a,t),uv(b,t),uv(b,T),uv(a,T)],0xbfc4ce)
    k.art.put(key,[point(a,t,offset),point(b,t,offset),point(b,T),point(a,T)],
      [uv(a,t),uv(b,t),uv(b,T),uv(a,T)])
  }
  for(let i=0;i<30;i++){
    const u=388.26+i*5.19,x=-18.34-k.random()*4
    g.tree(u,x,3.67+k.random()*1.86,.21+.43*k.random(),i%4?2:3)
  }
  k.flush('Hillside · split mural and planted crest',false)
}

function bollards(s,x,z,a,count=3){
  const b=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z))
  for(let i=0;i<count;i++){
    const u=2.51*i
    for(const x of [-1,1]){
      b.post(u+x,0,.047,.043,.16,1.19,metal)
      b.post(u+x,0,.054,.54,.162,.222,frame)
    }
    for(const y of [.38,1.14])b.post(u,0,2.04,.05,y,y+.042,0xb1b2b0)
    for(let j=-3;j<=3;j++)b.post(u+.247*j,0,.029,.03,.41,1.16,metal)
    b.post(u,.031,.98,.036,.626,1.002,0xf0eee8)
    for(const j of signs)b.post(u+j*.42,.058,.094,.034,.635,.992,0xaa4641)
  }
}

function rear(s,g){
  // The rear podium is tucked underneath a full-depth light monitor.
  // A broad grey gable faces the pool and two rows of slim windows face
  // the mural. Their rhythm is independent of the timber front of the library.
  const k=s.k
  // The concealed edge follows the back of the three-storey reading
  // wing. Otherwise the podium's zinc return slices through the 1F forum.
  const back=shell(s,rearPodium,-1.91,7.723,'zinc','roof',0x96969d)
  const along=back.at(-1)
  for(const [i,e] of back.entries()){
    if(i===back.length-1||i===5){
      const N=i===5?8:12,dx=e.w/N
      for(const lo of [1.01]){
        for(let j=0;j<N;j++){
          if(i===5&&lo<2&&j>1&&j<6)continue
          const u=(.5+j)*dx
          e.reveal(u-.46,u+.46,lo,lo+2.83,.168,0x4e5151,0x5b5551,1,.12)
          e.panel(u-.442,u-.35,lo,lo+2.8,0x999a98,.203)
        }
      }
    }
  }
  along.bar(.1,along.w-.1,5.71,5.829,0x57595b,.093)
  // Glass between the two rear blocks and a short stair over the raised
  // loading floor. Barriers are on the apron, clear of the bicycle lane.
  const e=back[5]
  e.curtain(.52,4.36,1,1.24,{left:4.26,right:12.31,light:0,fins:.136,trim:frame})
  e.door(8.28,4.93,2.88,1.07,4,.21)
  for(let j=0;j<6;j++)e.l.post(8.27,1.49+j*.39,8.34,.392,.06,1.11-.168*j,0x827f7d,0xb7b6b0)
  e.l.post(8.26,.654,8.39,1.49,-.83,1.104,concrete)
  e.bar(2.15,14.31,4.86,5.21,0x666663,3.31,.075,0x9a9c9b,true)
  const x=428.61
  s.patch(439.48,-95.72,22.76,24.79,'ash',.176,0xbab8b8)
  s.patch(440.58,-99.15,17.78,20.17,'asphalt',.19,0xe0dfe1)
  s.patch(434.38,-85.29,14.19,9.46,'granite',.226)
  s.post(435.61,-91.25,6.24,3.9,-.77,.855,0x7d7b79,0xa3a2a1)
  const curtain=edge(s,[443.42,-82.41],[426.86,-86.42])
  curtain.curtain(.31,7.722,2,2.14,{fins:.172,trim:metal,light:0})
  curtain.door(7.56,5.38,2.88,.26,4,.281)
  curtain.bar(.06,16.97,7.361,7.708,milk,.92,.016)
  const canopy=site(k,[...s.p(453.25,-103.1),s.angle+.46],59.45)
  for(const side of signs){
    for(let j=0;j<4;j++)column(canopy,side*1.83,-4.29+j*4,.091,.14,4.38,milk,9)
    canopy.post(side*1.87,1.78,.223,13.63,4.21,4.51,milk)
  }
  for(let j=0;j<8;j++)canopy.post(0,-4.42+j*1.74,3.74,.122,4.19,4.37,milk)
  canopy.post(0,1.79,4.45,14.17,4.39,4.54,0xeaeaea,0xc6c9cb,0,true)
  canopy.patch(0,1.79,5.81,14.21,'granite',.239)
  for(const [u,v,a,n] of [[x+5,-102.32,.082,4],[432.6,-97.55,pi/2,2],[448.81,-92.22,.22,2]]){
    if(s.clear(u,v,1.24))bollards(s,u,v,a,n)
  }
  for(let i=0;i<4;i++){
    const u=403.15+i*7.65,v=-105.83+i*.36
    g.tree(u,v,2.22,.39,3)
    g.patch(u,v,6.31,1.75,'hedge',.596,0xe0dfd0,.057)
    g.post(u,v,6.31,1.75,.09,.589,0x506442,0x627e54,.057)
  }
  k.flush('Library · northern reading room podium and service forecourt')
}

function roadway(s,g){
  const {k}=s
  const white=0xeeeae1
  g.patch(395.7,5.15,113.11,3.21,'sand',.149,0xefe1c9)
  g.patch(346.31,5.07,92.86,2.95,'paving',.141)
  g.patch(492.61,5.23,87.64,3.65,'sand',.141)
  g.patch(447.62,-3.982,178.96,.954,0x93928e,.163)
  g.patch(431,.03,134.62,6.712,'asphalt',.174,0xe6e4e4)
  for(const d of signs)g.patch(431,d*3.292,134.62,.112,white,.209)
  for(let i=0;i<17;i++)g.patch(367.62+i*8,0,3.07,.134,0xf2c678,.223)
  for(let i=0;i<451;i++){
    const x=360.13+i*.39
    g.patch(x,-3.968,.137,.642,0x414547,.199)
    if(i%3===0)g.patch(x+.195,-3.92,.031,.937,0x5e5d58,.204)
  }
  for(const u of [379.21,451.36,479.7]){
    for(const d of signs){
      const x=u+.17*d
      g.patch(x,1.63*d,3.44,.17,white,.227)
      for(const j of signs)g.stripe([x+1.71*d,1.63*d],[x+.89*d,1.63*d+.328*j],.149,white,.235)
    }
  }
  for(const x of [285.47,313.19,347.41,374.43,398.68,420.36,450.62,482.51,515.6]){
    const b=site(k,[...g.p(x,3.91),g.angle],g.y(x,3.91))
    column(b,0,0,.106,.111,6.66,metal,9,.082)
    for(let i=0;i<6;i++){
      const p=t=>b.q(0,-.84*(1-Math.cos(t*pi/12)),6.66+.84*Math.sin(t*pi/12))
      beam(k,p(i),p(i+1),.11,.111,metal)
    }
    b.post(0,-1.22,.203,1.03,7.44,7.58,metal)
    b.post(0,-1.44,.327,.973,7.41,7.61,0xefecea,0x737578)
  }
  for(const x of [382,408.76,442,475,507.71]){
    const v=1.49
    g.fill(arc(x,v,.381,.381,0,2*pi,18),0x444549,.242)
    g.path(arc(x,v,.396,.396,0,2*pi,18),.042,0xeabf62,.239,true)
    for(let i=-2;i<=2;i++)g.patch(x+i*.105,v,.031,.493,0x656264,.249)
  }
  k.flush('Hillside · service road, drains and bent lamps')
}

export function hillside(k){
  k.art.area('Library · hillside')
  const a=site(k),datum=site(k,lowerGrid,59.45)
  const row=[...a.p(0,-118.058),a.angle+.01185],g=site(k,row)
  const s=site(k,row,u=>59.25+(u-262)*.00167+1.152*Math.min(1,Math.max(0,(u-484)/22)))
  bank(s,g)
  rear(datum,a)
  roadway(s,g)
  libraryRoad(k)
}
