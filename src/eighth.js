// The school photograph is taken from the NW. A is the taller wing on
// the ring road, B faces the central lawn. The detached tower beside the
// canal is deliberately left unlettered. See docs/music.md.
import {site,rectCorners,signs,pi,arc,smooth} from './site.js'
import {edge,parapet,roofPlant,volume,frame,milk,concrete,shell} from './envelope.js'
import {arrayRoof} from './residential.js'
import {origin} from './streetscape.js'
import {musicLevel} from './music-halls.js'
import {groundcover} from './border.js'
import {admission,lawnEntry,upstairs,eastCourt} from './eighth-floor.js'
import {lights} from './sports-fixtures.js'

const ivory=0xefeae0,bone=0xe6deca,rose=0xc48b7f,blush=0xe5b9ab,clay=0x9c5745,
  dark=0x5f3932,steel=0x54545b,white=0xf9f5ea
const start=5.328,rise=3.256
const aFrame=[-282.399,371.891,.291],bFrame=[-303.494,408.179,.009]

// Full-height rose louvres alternate with the inset operable windows.
// The vent below a sash occupies a single bay, not the whole floor.
function rooms(e,n,count,opt={}){
  const {red=false,left=.147,right=e.w-.147}=opt
  const skin=red?0xb15a4b:bone,lip=red?0xa25545:ivory
  const w=right-left,d=w/count
  for(let i=opt.from||0;i<n;i++){
    const y=start+i*rise,b=i===0
    const top=y+rise-.155,tint=red?0xb05848:i%3===0?0xf1aba2:0xefb8ae
    if(!b||!opt.open)e.panel(left,right,y,top,skin,.053)
    if(b&&opt.open==='hall'){
      e.bar(left-.057,left+7*d,y-.128,y+.084,lip,.643,.027,lip,true)
      e.bar(left+9*d,right+.057,y-.128,y+.084,lip,.643,.027,lip,true)
    }else e.bar(left-.057,right+.057,y-.081,y+.084,lip,.643,.027,lip,true)
    for(let j=0;j<count;j++){
      const u=left+d*j
      const x=u+.122,r=x+d*.569,space=u+d-.083
      const sill=b?y+.195:y+.901,head=b?top-.712:top-.116
      if(b&&opt.open){
        if(opt.open==='hall'&&(j===7||j===8))continue
        if(Array.isArray(opt.open)){
          const b=sill+.547
          for(const [a,l,t,h] of [[u,x,start-.152,top+.178],[r,u+d,start-.152,top+.178],[x,r,start-.152,b],[x,r,head,top+.178]])
            e.bar(a,l,t,h,lip,.28,-.142,lip,true)
          lights(e.l,opt.open,[x,.136],[r,.136],2,b,head,.068,steel,false)
        }else e.bar(u,u+d,start-.149,top+.159,skin,.174,-.113)
      }
      if(!b||!Array.isArray(opt.open)){
        e.panel(x-.084,r+.082,y+.112,top,lip,.103)
        e.reveal(x,r,sill,head,.168,0xb4c3c9,0x444343,2,.163)
      }
      e.panel(x-.028,r+.028,b?head-.536:sill+.327,b?head-.453:sill+.427,steel,.382)
      e.panel(x+.447*(r-x),x+.447*(r-x)+.058,sill,head,frame,.374)
      if(!b&&(j+i*3)%4<2)e.panel(x,r,y+.133,sill-.114,'louver',.172,tint)
      e.panel(r+.099,space,y+.137,top+.038,'louver',.337,tint)
      e.panel(r+.071,space,y+.126,y+.267,lip,.36)
      e.panel(space,space+.124,y+.096,top,lip,.365)
      if(b)e.bar(r+.011,space+.262,top-.491,top+.135,lip,.391,.087)
      if((j+1)%3===0||j===count-1){
        const a=j===count-1?right-.18:space-.062
        e.bar(a,a+.185,y-.081,top+.216,lip,.648,.023)
      }
    }
  }
  e.bar(left-.05,right+.043,start+n*rise-.163,start+n*rise+.019,lip,.641,.022)
  e.bar(left-.11,left+.069,start+(opt.from||0)*rise-.064,start+n*rise+.036,lip,.608)
}
function cap(e,n,tall=false){
  const h=start+n*rise,w=e.w
  e.panel(.012,w-.011,h,h+2.831,'porcelain',.041,0xfffef6)
  for(let j=0;j<12;j++){
    if(j===3||j===8||j===5&&!tall)continue
    const x=w*(j+.51)/12,r=Math.min(1.435,w/28)
    e.panel(x-r,x+r,h+1.062,h+(j%4?2.193:1.818),'louver',.099,j===11&&tall?0x665352:0xe9a598)
  }
}
function gable(e,n,letter){
  const top=start+n*rise+2.812,w=e.w,large=letter==='A'
  const x=w*.522
  e.panel(.021,w-.016,start-.165,top,blush,.045)
  e.panel(.033,x-.429,large?start+rise*5:start+.15,top,large?white:0xf1c9ba,.087)
  e.panel(x-.441,x+.989,start+1.611,top-.04,0xc28f83,.119)
  const y=top-(large?17.476:12.897)
  e.sign(.586,x-.813,y,y+7.633,letter,'',{fg:'#5e352c',font:'700'},.211)
  for(let i=0;i<n;i++){
    const h=start+rise*i
    e.reveal(x-.326,x+.908,h+.463,h+2.828,.099,0x868f9a,0x7b6158,1,.164)
    e.reveal(w*.699,w*.757,h+1.087,h+2.34,.151,0x989fa6,0x985e4d,1,.104)
  }
  e.reveal(x-.341,x+.942,top-2.219,top-.556,.151,0xafbbc2,steel,1,.169)
  if(large)e.reveal(3.561,5.294,top-2.032,top-1.062,.091,0xbbc3ce,steel,1,.135)
}
function podium(s,w,d,panes){
  const outline=rectCorners(-.137,-.142,w-1.591,d-2.745)
  const P=outline.map((p,i)=>edge(s,p,outline[(i+1)%4]))
  const face=P[1],x=face.w*.647
  for(const i of [0,2,3])P[i].bar(-.018,P[i].w+.012,-1.109,4.921,0xe4dac7,.227,-.223)
  for(const [i,e] of P.entries()){
    if(e===face){
      const t=x-4.192,u=x+4.192
      e.bar(-.025,t,-1.13,4.926,ivory,.213,-.209)
      e.bar(u,e.w+.024,-1.13,4.926,ivory,.213,-.209)
      e.bar(t,u,3.529,4.916,dark,.413,-.207)
      lawnEntry(s,panes,e,t,u)
      e.bar(t-.446,u+.446,3.727,4.363,clay,2.498,.105,0x8c4c3a,true)
      e.sign(x-3.288,x+3.288,3.753,4.327,'第 八 书 院  B 栋','EIGHTH COLLEGE B',{bg:'#8e4736',fg:'#fbefde'},2.635)
      for(const j of signs){
        const a=x+j*3.901
        e.bar(a-.218,a+.216,.121,4.52,clay,.78,.067)
        e.bar(a-.103,a+.098,1.11,2.753,milk,.193,.869)
      }
      e.l.patch(x,2.267,9.276,4.74,'piazza',.212)
      e.l.patch(x,.637,5.172,.775,'louver',.234,0xb3a292)
      e.l.patch(x,2.746,8.814,.114,'louver',.241)
      const a=e.l.q(x,.724,.239),b=e.l.q(x,4.227,.212)
      s.k.passage('Eighth College B · forecourt',a,b)
      const sideWidth=e.w-(u-t)
      for(const bounds of [[.212,t-.066],[u+.068,e.w-.242]]){
        const [l,r]=bounds,n=Math.max(1,Math.round(4*(r-l)/sideWidth))
        for(let j=0;j<n;j++){
          const a=l+(r-l)*j/n,b=l+(r-l)*(j+1)/n
          e.panel(a,b,.229,5.119,'porcelain',.049,0xfff1db)
          e.bar(a+.1,a+.891,.178,4.872,clay,.307,.074)
          e.bar(a+.182,b-.368,4.173,4.874,clay,.223,.152)
          if((j+i)%3===1)e.reveal(a+1.118,b-.794,1.123,3.827,.236,0xa7a9a9,0x87564b,2,.135)
          else e.panel(a+1.16,b-.771,.449,3.871,'screen',.127,0xf3dcc7)
        }
      }
      continue
    }
    const step=i===3?6.22:7.04,N=Math.max(2,Math.round(e.w/step))
    for(let j=0;j<N;j++){
      const a=e.w*(j+.5)/N,u=e.w/N,r=u*.369
      if((j+i)%3===0){
        e.reveal(a-.912,a+.914,.239,2.919,.206,0xa9bec2,frame,2,.079)
        e.bar(a-1.476,a+1.473,3.114,3.297,0x676e75,1.696,.096,0x777f87,true)
        e.l.patch(a,1.42,2.495,2.783,'piazza',.208)
      }else{
        e.panel(a-r,a+r,.674,4.118,'screen',.053,0xdebea8)
        e.bar(a-r,a-r+.613,.037,5.081,clay,.264,.111)
        e.bar(a-r,a+r,3.914,4.78,clay,.318,.073)
      }
    }
  }
  for(let x=-w/2+.793;x<w*.5;x+=6.447)for(const j of signs){
    if(j>0&&Math.abs(w*.5+x-.659-face.w*.647)<3.49)continue
    s.post(x,(d*.5-.634)*j,.683,.76,-.31,5.101,ivory)
  }
  return face.l.p(x,1.991)
}
function blockA(k,panes){
  const s=site(k,aFrame,musicLevel),w=46.751,d=16.723,n=13,H=start+n*rise+2.842
  const E=volume(s,0,0,w,d,8.478,H,blush,'roof',0xffffff,true)
  gable(E[0],n,'A')
  E[2].panel(0,d,start-.152,H,'porcelain',.061)
  E[2].windows(start,H,13,{bay:6.67,margin:1.822,width:.227,face:.074})
  for(const i of [1,3]){
    const e=E[i]
    const gap=i===1?w-13.83:13.83
    rooms(e,n,10,{open:i===1?'hall':panes,left:i===1?.128:gap,right:i===1?gap:w-.121})
    rooms(e,n-6,4,{open:'solid',left:i===1?gap:.183,right:i===1?w-.155:gap,red:true})
    rooms(edge(e.l,[i===1?gap:0,0],[i===1?w:gap,0]),n,4,{left:.204,right:13.682,red:false,from:n-6})
    cap(e,n,true)
  }
  admission(s,panes)
  parapet(s,rectCorners(0,0,w,d),H,white,.32,.658)
  const head=volume(s,4.257,2.644,14.427,8.243,H,H+3.161,'porcelain','roof')
  head[3].curtain(H+.386,H+1.96,1,1.774,{trim:steel,left:1.442,right:12.997})
  head[0].windows(H,H+2.728,1,{bay:2.84,width:.34,height:.46})
  roofPlant(s,5.836,2.274,7.247,4.118,H+3.234,4)
  for(const [x,z,w,d] of [[-16.748,-1.981,8.776,7.141],[14.803,-3.547,6.612,7.483],[-8.337,4.21,6.409,4.62]])
    roofPlant(s,x,z,w,d,H+.133,3)
  arrayRoof(s,-17.787,5.11,8.266,4.387,H+.27)
  arrayRoof(s,18.048,3.57,8.318,6.464,H+.27)
  k.flush('Eighth College A · road wing, painted gable and rooftop equipment')
  return s
}

function blockB(k,s,panes){
  const f=site(k,bFrame,musicLevel),w=40.118,d=16.864,n=8,H=start+n*rise+2.826
  const E=volume(f,0,0,w,d,8.479,H,ivory,'roof',0xffffff,true)
  gable(E[0],n,'B')
  E[2].panel(0,d,8.438,H,clay,.051)
  E[2].panel(0,6.585,5.149,8.491,clay,.051)
  for(const i of [1,3]){
    rooms(E[i],n,12,{open:i===1?panes:'solid'})
    cap(E[i],n)
  }
  const door=podium(f,w,d,panes)
  parapet(f,rectCorners(0,0,w,d),H,ivory,.324,.521)
  arrayRoof(f,-13.306,0,11.238,15.471,H+.264)
  arrayRoof(f,.071,-3.58,12.648,7.323,H+.21)
  const head=volume(f,11.481,-2.343,13.926,9.452,H,H+2.233,'porcelain','roof')
  head[1].panel(.589,13.264,H+.21,H+2.146,'louver',.092)
  for(let i=0;i<3;i++)roofPlant(f,-4.606+i*3.932,3.72,3.384,5.561,H+.112,3)
  roofPlant(f,11.777,-2.863,8.779,4.188,H+2.291,4)
  // The eastern end of B turns back under a short, pink-edged wing.
  const end=volume(s,-278.596,405.041,10.281,10.192,8.48,start+7*rise+.56,blush,'roof',0xffffff,true)
  for(const i of [1,2])rooms(end[i],7,3,{open:'solid',left:i===1?1.667:.116})
  end[1].bar(.017,1.643,5.267,start+5*rise,blush,1.146,.104)
  const glass=volume(s,-278.194,404.971,7.824,7.35,-.53,4.934,0x513f3e,0xb8957f)
  for(const i of [1,2]){
    const e=glass[i]
    e.curtain(.342,4.131,1,1.36,{trim:steel,band:.134,fins:.153})
    e.bar(-.08,e.w+.068,3.226,3.358,steel,.2,.026)
    for(const x of [.068,e.w-.068])e.bar(x-.291,x+.291,-.109,4.75,clay,.529,.093)
    e.bar(-.419,e.w+.479,4.218,4.836,clay,.956,.087,clay,true)
  }
  roofPlant(s,-278.635,405.181,5.289,6.72,start+7*rise+.613,3)
  k.flush('Eighth College B · garden wing and stepped return')
  return [door,f]
}

// The tower across the drive has a stepped plan with a long recess
// between its narrow window bays. It does not bear either college letter.
function west(k,s){
  const P=[[-364.131,389.541],[-367.12,396.524],[-365.013,397.447],[-365.808,399.219],
    [-359.218,402.024],[-360.332,404.407],[-362.735,403.395],[-365.522,409.928],
    [-355.085,414.391],[-352.327,408],[-345.124,411.037],[-340.196,399.827]]
  const ctr=[-355.247,402.637],H=start+14*rise+.998
  const up=shell(s,P,4.77,H,blush,'roof',0xffffff,true)
  const inset=P.map(([x,z])=>[ctr[0]+(x-ctr[0])*.905,ctr[1]+(z-ctr[1])*.89])
  const low=shell(s,inset,-.919,4.84,rose,'roof')
  for(const [i,e] of up.entries()){
    const l=low[i],w=e.w
    if(l.w>5.8){
      const entry=i===7,x=l.w*.672
      l.curtain(.279,4.417,1,1.962,{trim:frame,band:.277,left:.23,right:l.w-.23,
        openings:entry?[l.doorCut(x,3.135,3.121,.22)]:[]})
      l.bar(.011,l.w-.01,3.979,4.772,clay,.451,.059)
      if(entry){
        l.door(x,3.135,3.121,.22,2,.32,false)
        l.bar(x-2.394,x+2.396,3.724,4.523,0x914b39,2.782,.186,clay,true)
        l.l.patch(x,2.195,8.348,4.413,'piazza',.216)
        l.l.patch(x,.788,3.313,.945,'louver',.241)
        k.passage('Channel tower · door',l.l.q(x,.839,.229),l.l.q(x,3.636,.216))
      }
    }
    if(w<3.449){
      e.panel(.007,w-.011,4.78,H,'porcelain',.026,0xfbe4dc)
      continue
    }
    if(i===11){
      // Projecting paired window stacks frame a recessed, two-tone core.
      const c=w*.31
      e.bar(.013,c+.256,4.833,H,white,.756,.035)
      e.bar(w-4.816,w-.011,4.783,H,0xe4cdc7,.524,.021)
      for(const [u,v] of [[.022,c],[w-4.724,w-.189]]){
        const a=edge(e.l,[u,.833],[v,.833])
        rooms(a,14,u<1?2:1)
      }
      e.panel(c+.493,w-5.273,4.793,16.233,0xa05d50,.091)
      e.panel(c+.687,w*.547,16.247,30.371,0xa55d4a,.093)
      e.panel(w*.681,w-4.8,4.866,H-.811,'louver',.125,0xb3b6b8)
      for(let j=0;j<14;j++){
        const y=start+j*rise+1.409
        for(const x of [w*.405,w*.622]){
          if(j>2&&j<7&&x<w*.48)continue
          e.reveal(x-.428,x+.428,y,y+1.1,.07,0xaca4a3,0x9a7667,1,.112)
        }
      }
    }else if([3,7,9].includes(i)){
      rooms(e,14,i===7?3:2)
    }else{
      e.panel(.054,w-.053,4.833,H,'porcelain',.027,i===0?0xffe1d2:0xf8cdbf)
      e.windows(start,H-.434,14,{margin:.824,bay:4.711,width:.312,height:.452,sill:.243,dep:.137,trim:0x8f7770})
    }
  }
  parapet(s,P,H,white,.306,.861)
  const top=site(k,[-354.017,401.087,.405],musicLevel)
  volume(top,1.715,-1.808,8.437,7.53,H,H+2.632,'porcelain','roof')
  roofPlant(top,2.291,-1.62,5.411,4.509,H+2.674,3)
  roofPlant(top,-2.208,6.247,3.414,3.784,H+.136,2)
  arrayRoof(top,-8.63,-3.413,6.044,5.71,H+.22)
  arrayRoof(top,8.193,-.491,3.292,9.426,H+.22)
  k.flush('Music channel · detached residential tower')
}

function elevated(k,s){
  // The two parts of the bridge leave the third-storey opening visible
  // above the low terrace when looking through from the planted court.
  const slab=[[-283.398,379.406],[-283.398,400.917],[-273.492,400.917],[-273.492,382.412]]
  const low=shell(s,slab,4.381,5.211,0xbfa69b,'piazza',0xffffff,true)
  const high=shell(s,slab,13.391,20.644,0xac7365,'sedum',0xffffff,true)
  for(const i of [0,2]){
    const e=high[i],l=low[i]
    e.curtain(14.194,19.651,2,2.067,{trim:steel,band:.211,fins:.083,d:.068,left:.832,right:e.w-.868})
    for(const y of [13.53,16.572,19.643])e.bar(.553,e.w-.438,y,y+.673,0xb47365,.229,.122)
    e.bar(.067,e.w-.088,13.077,13.498,0x716664,.257,.067)
    e.bar(.297,e.w-.35,20.553,20.75,0xa49789,.384,.032)
    e.l.rail([.504,.014],[e.w-.558,.014],20.707,.673,0x82796f)
    for(let j=0;j<12;j++)l.l.post(.794+(l.w-1.588)*j/11,0,.077,.076,5.143,6.352,0xa2897a)
    l.bar(.591,l.w-.417,6.307,6.391,dark,.123,.019)
    const frame=edge(l.l,[.78,.088],[l.w-.842,.088])
    frame.panel(0,frame.w,4.462,6.324,'bridgeScreen',.034,0xccaaa0)
    for(const t of [.037,.684]){
      const r=.781+t*(frame.w-1.971)
      frame.panel(r,r+2.489,4.487,6.331,'bridgeScreen',.077,0xae5b42)
    }
  }
  for(const z of [383.981,398.473]){
    s.post(-278.487,z,9.998,.86,12.707,13.442,0x736768,0xa7907f,0,true)
    for(const x of [-282.347,-274.644]){
      s.post(x,z,.913,.953,-.567,13.311,0xe0d8c8)
      s.post(x,z,.982,1.017,.107,.387,0x827773)
    }
  }
  for(let j=0;j<6;j++){
    const z=384.35+j*2.751
    s.post(-278.484,z,9.72,.215,12.954,13.461,0x88786f,milk,0,true)
    s.post(-278.484,z,9.711,.193,4.185,4.431,0x9b7567,milk,0,true)
    if(j%2===0)s.post(-278.412,z-.704,3.11,.126,4.323,4.39,white,white,0,true)
  }
  k.flush('Eighth College · open double bridge')
}

function courts(k,s,B){
  s.patch(-297.714,390.333,58.852,25.113,'piazza',.183)
  s.patch(-266.23,393.44,19.32,58.7,'piazza',.146,0xffffff,.254)
  s.patch(-342.918,399.779,34.317,32.77,'piazza',.185)
  s.patch(-351.612,406.93,28.914,20.513,'piazza',.181)
  s.patch(-298.547,391.257,41.64,10.255,'sand',.196,0xfff9e9)
  s.patch(-299.313,392.469,30.346,4.416,'piazza',.207)
  s.patch(-278.577,391.103,15.12,8.586,'piazza',.203)
  s.patch(-298.013,417.475,13.748,6.444,'piazza',.19)
  s.patch(-293.608,377.25,9.157,9.744,'piazza',.188)
  const withPlanting=[[-289.362,382.111,4.945,2.72,.286],
    [-307.231,397.618,23.262,3.922,0],[-289.221,397.538,7.283,3.661,0],
    [-310.518,376.026,5.373,2.454,.327]]
  for(const [j,[x,z,w,d,a]] of withPlanting.entries()){
    const f=site(k,[x,z,a],musicLevel)
    const P=smooth([[-w*.499,0],[-w*.405,-d*.442],[w*.364,-d*.479],
      [w*.5,-d*.106],[w*.453,d*.391],[w*.117,d*.413],[-w*.391,d*.449]])
    f.base(P,.156,.284,concrete,0x5f7638)
    f.fill(P,'hedge',.311,0xeeebc1)
    for(let i=0;i<Math.ceil(w/2.61);i++){
      const u=w*((i+.5)/Math.ceil(w/2.61)-.5)
      groundcover(f,u,.233,2.319,d*.418,.767,17,.274)
      if((i+j)%3===0)f.tree(u,.076,1.957,.46,3,.311)
    }
  }
  k.passage('Eighth College B · lawn arcade',s.q(...B,.23),s.q(-298.06,420.32,.213))
  k.passage('Eighth College · under both links',s.q(-321.786,390.625,.201),s.q(-294.479,390.673,.204),
    s.q(-285.162,390.674,.199),s.q(-278.462,391.93,.203),s.q(-274.41,393.432,.202),
    s.q(-272.64,393.822,.211),s.q(-271.221,395.58,.218))
  k.flush('Eighth College · gardens at the base of the dormitories')
}
export function residences(k,s){
  const panes=[],a=blockA(k,panes),[B,b]=blockB(k,s,panes)
  west(k,s)
  elevated(k,s)
  courts(k,s,B)
  drive(k,s)
  upstairs(a,b,panes)
  eastCourt(a,panes)
}

// Both the landscaped median and the spur behind B are visible in the
// college's aerial. The north verge climbs to meet the road to the lake.
function drive(k,s){
  const g=site(k,origin)
  const lane=smooth([[-363.75,385.843],[-352.278,385.211],[-341.876,389.438],
    [-334.934,394.092],[-330.366,398.608],[-329.482,403.583],[-329.801,410.471]],4,false)
  const corner=smooth([[-349.371,380.511],[-345.731,379.474],[-341.311,380.447],[-338.289,384.298],[-336.377,392.813]],4,false)
  // Follow the climb to the road, bending between the west end of A
  // and the planting bed instead of carrying the flat courtyard uphill.
  const way=[[-302.374,353.897],[-305.922,364.612],[-307.522,370.624],[-307.728,372.319],
    [-304.783,374.814],[-304.476,377.298],[-305.311,380.106],[-305.218,384.911],[-307.16,390.67]]
  g.path(way,2.936,'piazza',.184)
  g.fill([[-309.37,370.585],[-302.176,371.883],[-299.461,379.028],[-308.404,380.179]],'piazza',.178)
  k.passage('Eighth College · around A from the north verge',...way.map(p=>g.q(...p,.184)))
  g.path([[-319.613,365.298],[-309.736,375.549],[-313.221,388.266]],6.314,'piazza',.132)
  g.path(smooth([[-377,390.46],[-364.133,402.663],[-356.298,410.414],[-342.162,416.441],[-330.822,417.773]],4,false),
    6.28,'piazza',.141)
  g.path([[-302.374,353.897],[-284.237,354.122],[-257.337,361.853],[-248.336,368.29]],8.819,'piazza',.17)
  for(const [i,P] of [corner,lane].entries()){
    const w=i?7.278:9.781
    g.path(P,w+.61,'sand',.223+i*.01)
    g.path(P,w,'asphalt',.256+i*.013,false,0xc3c7d7)
  }
  g.fill([[-361.182,383.339],[-342.142,375.407],[-339.828,382.565],[-335.721,391.965],[-344.593,392.417],
    [-362.618,386.849]],'asphalt',.245,0xc3c7d7)
  const stripe=(x,z,a,w)=>{
    for(let j=-2;j<=2;j++){
      const p=k.point(x,z,0,j*.747,a)
      g.patch(...p,w,.336,0xe9e7da,.301,0xffffff,a)
    }
  }
  stripe(-334.64,394.071,.716,2.315)
  stripe(-332.212,371.584,-.61,2.283)
  stripe(-370.693,387.324,-.183,2.352)
  const yellow=0xdeb647
  const hatch=(site,w,d,h)=>{
    site.path(rectCorners(0,0,w,d),.115,yellow,h,true)
    for(let j=-4;j<=4;j++){
      const t=(d+w)*j/9
      for(const k of signs){
        const a=Math.max(-w*.5,t-d*.5),b=Math.min(w*.5,t+d*.5)
        site.stripe([a,k*(t-a)],[b,k*(t-b)],.09,yellow,h+.002)
      }
    }
  }
  hatch(site(k,[-348.293,386.936,.409]),12.39,5.311,.307)
  hatch(site(k,[-298.002,390.644,.008],musicLevel),17.461,4.37,.228)
  for(const [i,P] of [
    [[-334.994,386.418],[-333.884,381.624],[-329.364,378.042],[-324.61,377.829],[-320.444,380.28],
      [-318.76,387.761],[-322.127,393.611],[-326.246,394.185]],
    [[-315.183,367.869],[-310.374,364.382],[-310.033,370.613],[-309.879,373.281],
      [-307.335,375.074],[-307.627,381.373],[-309.115,382.721],[-314.347,382.245]],
    [[-302.845,376.475],[-297.715,377.912],[-295.931,380.849],[-296.647,382.764],
      [-302.973,382.146],[-303.166,379.427]],
    [[-373.866,397.118],[-369.384,392.698],[-367.807,398.473],[-364.741,401.772],
      [-367.567,404.051],[-373.517,401.759]]
  ].entries()){
    const fence=smooth(P,5)
    g.path(fence,.379,0xb3a88d,.362,true)
    g.fill(fence,'lawn',.334,0xe5efad)
    g.path(fence,.136,0xededdb,.376,true)
    for(let j=0;j<fence.length;j+=2){
      const [x,z]=fence[j]
      if(i===2&&z>379.72&&x< -299.166)continue
      groundcover(g,x,z,.691,.67,i===1||i===2?.398:.607,9,.351)
    }
    const center=k.mid(P)
    if(!i){
      g.tree(...center,3.684,.461,3,.317)
      g.tree(center[0]+3.24,center[1]+2.588,2.119,.699,3,.318)
      g.light(center[0]-3.342,center[1]+.478,4.875)
      g.fill(arc(center[0]-3.521,center[1]+.611,1.387,1.38,0,pi*2,18),'hedge',.351)
    }
  }
  const trees=[[-312.211,376.537,3.516],[-309.63,379.781,2.91],[-307.769,363.576,2.848],
    [-311.066,372.231,2.432],[-369.903,399.049,2.44],[-309.696,349.768,2.601],[-316.167,355.221,2.687],
    [-322.753,360.124,2.645],[-329.363,364.993,2.481],[-336.624,369.197,2.717],[-348.556,374.788,2.411],
    [-289.711,337.633,2.6],[-280.382,338.171,2.557],[-270.411,340.821,2.775],[-257.109,345.146,2.391]]
  for(const [x,z,r] of trees)g.tree(x,z,r,.69,3,.117)
  // Light housings, two recycling bins and the condenser screens at the
  // corners of the court. Leave the walk under the two bridges clear.
  for(const [x,z] of [[-319.781,395.379],[-282.038,396.08],[-344.926,393.601]]){
    for(const j of signs){
      const a=x+j*.339
      s.post(a,z,.575,.582,.193,1.109,j<0?0x33836f:0x406791)
      s.post(a,z,.609,.611,1.108,1.186,0x474849)
      s.post(a,z-.298,.344,.039,.915,1.037,0x393837)
    }
  }
  const a=site(k,aFrame,musicLevel)
  for(let j=0;j<4;j++){
    const x=-20.866+1.064*j
    a.post(x,-8.861,1,.621,-.455,1.661,concrete,milk)
    a.panel([x+.422,-9.184],[x-.432,-9.184],.592,1.537,'louver')
  }
  for(let j=0;j<9;j++){
    const p=k.point(-316.8,395.35,1.816*j,.015,.007)
    s.patch(...p,1.27,.551,'sand',.216)
  }
  k.passage('Eighth College · B west drive',...lane.slice(3,-1).map(a=>g.q(...a,.271)))
  k.flush('Eighth College · internal drive, planted island and north verge')
}
