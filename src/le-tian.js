// Brick forecourt and three glazed portals in VR 27. The public activity
// space is on 3F. Where the camera does not cover the link, the stair
// return, lobby, lift and corridor are an inferred circulation layout.
import {site,lowerGrid,pi,signs} from './site.js'
import {edge,parapet,roofPlant,milk,metal,frame} from './envelope.js'
import {entranceGlass,pivot} from './teaching-halls.js'
import {passengerLift} from './lift.js'
import {room} from './community-rooms.js'
import {stair} from './teaching.js'
import {column,beam} from './spatial.js'
import {azalea} from './horticulture.js'
import {creatorRooms} from './le-tian-cide.js'

export const leTianFrame=[48.55,-103.58,.06517]
export const leTianLevels=[.371,5.162,9.684]
const width=55.132,depth=29.328,top=22.874,doors=[2.761,16.312,36.178]
const glassFrame=0x384049,aluminium=0xb1b5b3,ceiling=0xf3efea

function porch(s,x,panes){
  const {k,q}=s
  const f=room(s,x,.065,pi,leTianLevels[0])
  pivot(f,panes)
  const u=x-4.172,v=x+3.337
  for(let i=0;i<7;i++){
    const a=u+(v-u)*i/6
    s.post(a,.969,.079,1.919,4.833,4.929,glassFrame)
    if(i===1||i===5)beam(k,q(a,.257,5.334),q(a,1.737,4.885),.044,.041,metal)
    if(i===0)continue
    const b=a-(v-u)/6
    panes.push([q(a,.013,4.885),q(a,1.958,4.885),q(b,1.958,4.885),q(b,.013,4.885)])
  }
  s.post((u+v)*.5,1.898,v-u+.113,.129,4.79,4.932,glassFrame)
  k.passage(x===doors[1]?'Le Tian · main entry':'Le Tian · entrance '+x,s.q(x,4.545,.24),s.q(x,.815,.382),s.q(x,-3.776,.386))
}

// The three floor slabs use the same openings as the physical car and
// the stair. There is no invisible floor across either shaft.
function decks(s){
  const {post,k}=s
  for(const [i,y] of leTianLevels.entries()){
    const deck=(x,X,z,Z)=>{
      post((x+X)/2,(z+Z)/2,X-x,Z-z,i?y-.224:-1.57,y-.016,0xbeb8ae,0xa9a9a7,0,true)
      s.patch((x+X)/2,(z+Z)/2,X-x,Z-z,'polished',y,i===2?0xadb8b3:0xdfe9ed)
    }
    deck(0,width,-depth,-10.827)
    deck(0,width,-5.528,.141)
    deck(0,5.608,-10.827,-5.528)
    if(!i)deck(5.608,11.554,-10.827,-5.528)
    deck(11.554,17.483,-10.827,-5.528)
    deck(17.483,20.517,-8.002,-5.528)
    deck(20.517,width,-10.827,-5.528)
    const l=room(s,0,0,0,y)
    // The hillside abuts the retaining wall. The galleries on 1F and
    // 2F stop at that wall. Only 3F spans the whole depth of the wing.
    const rear=i===2?-depth+.161:-12.955
    const boundary=[[.16,-.114],[width-.13,-.114]]
    if(i===0)boundary.push([width-.13,-6.808],[27.378,-6.808],[27.378,rear])
    else boundary.push([width-.13,rear])
    boundary.push([.16,rear])
    k.region?.(l,boundary,
      [[[17.421,-10.911],[20.579,-10.911],[20.579,-7.976],[17.421,-7.976]],
       [[5.59,-10.852],[11.571,-10.852],[11.571,-5.493],[5.59,-5.493]]],0)
    const D=(u,v)=>l.q(u,v,.012)
    k.passage('Le Tian · '+(i+1)+'F from lift to stair',D(19,-7.033),D(19,-4.128),D(3.908,-4.128),D(3.908,-8.911))
    if(i>0){
      l.rail([5.616,-5.573],[11.567,-5.573],.041,1.067,metal)
      l.rail([11.549,-5.571],[11.549,-10.82],.031,1.066,metal)
      l.rail([5.616,-10.814],[11.547,-10.814],.029,1.059,metal)
    }
    if(i===2)l.rail([5.601,-5.563],[5.601,-7.488],.021,1.048,metal)
    if(i<2){
      const rise=(leTianLevels[i+1]-y)/2
      stair(s,5.608,-6.539,y,rise,3.893,1.831)
      stair(s,9.501,-8.535,y+rise,rise,3.893,1.831,pi)
      post(10.527,-7.835,2.054,4.588,y+rise-.239,y+rise,0xc0b9b2,0xd8d1ca,0,true)
      l.rail([9.568,-10.044],[11.46,-10.044],rise,.963,frame)
      l.rail([11.46,-10.044],[11.46,-5.655],rise,.963,frame)
      k.passage('Le Tian · stair landing '+i,l.q(4.58,-6.536),l.q(5.56,-6.536),
        l.q(9.531,-6.536,rise),l.q(10.424,-6.536,rise),l.q(10.424,-8.535,rise),l.q(9.507,-8.535,rise),
        l.q(5.591,-8.535,2*rise),l.q(4.469,-8.535,2*rise))
    }
    const e=edge(l,[14.418,-8.042],[17.281,-8.042])
    e.bar(0,e.w,.006,3.47,0xbdbbb2,.177,-.202)
    e.sign(.55,2.34,1.258,2.223,(i+1)+'F',i===2?'CIDE':'LE TIAN',{fg:'#53365c',serif:true},.021)
    for(let j=0;j<5;j++)l.diffuser(3.697+j*3.352,-3.623,3.427,1.175,.193,4.491,3.334)
    for(const x of [3.307,13.161,21.11])post(x,-10.453,.448,.448,y-.07,leTianLevels[i+1]??y+3.595,0xd7d6cc)
    if(i!==2){
      post(width/2,-13.119,width,.28,y-.082,leTianLevels[i+1],0xede9e5)
      if(!i){
        post(27.501,-9.977,.242,6.231,y-.081,leTianLevels[i+1],0xdeddd6)
        post(41.286,-6.946,27.744,.247,y-.081,leTianLevels[i+1],0xe8e5dd)
        for(let j=0;j<3;j++){
          const x=32.346+j*8.893
          post(x,-6.804,2.251,.067,y,y+2.546,0x617078)
          post(x+.998,-6.715,.036,.082,y+.858,y+1.392,metal)
        }
      }
      for(const u of [1.383,10.85,29.544,43.46,52.274])post(u,-12.961,2.681,.076,y,y+2.678,0x424b56)
      for(let m=0;m<(i?10:5);m++)l.diffuser(1.871+m*5.502,-10.275,3.414,.301,.762,4.951,3.329)
      for(let m=0;m<6;m++)l.diffuser(24.113+m*5.214,-4.57,3.419,.24,1.232,5.218,3.318)
    }
  }
  post(width*.5,-depth/2,width,depth,leTianLevels[2]+3.672,top,0xd4d2d2,0xaaa9aa,0,true)
  s.patch((width+end)/2,-depth/2,width-end,depth,'roof',top+.017)
  k.flush('Le Tian · stairs, galleries and envelope')
  passengerLift(s,19,-8,0,'Le Tian',leTianLevels.map((h,i)=>[(i+1)+'F',h,['红砖广场','楼层平台','CIDE 活动空间'][i]]),'乐天楼')
}

// The side view in 27L fixes the banner and the west edge. The front
// view by itself has almost no coverage of the first of the three doors.
const end=-6.083
const bays3=[1.099,3.785,7.691,10.407,14.522,17.281,21.48,22.982,25.531,28.887,
  32.196,35.943,38.522,42.221,44.919,48.871,51.443,53.827]

function inscriptions(front){
  const {k,q}=front.l
  const curls=k.art.illustration('Le Tian · scrolls',336,529,(c,w,h)=>{
    c.save()
    c.scale(w/336,h/529)
    c.lineCap='round'
    c.strokeStyle='#9f8db0'
    for(let i=0;i<5;i++){
      c.lineWidth=i%2?7:13
      const x=25+67*i,y=506-118*Math.sin(i*.58)
      c.beginPath()
      c.moveTo(x-48,549)
      c.bezierCurveTo(x+90,y-90,x-71,y-147,x-11,y-215)
      c.bezierCurveTo(x+30,y-259,x+62,y-233,x+45,y-199)
      c.bezierCurveTo(x+24,y-174,x+7,y-202,x+23,y-213)
      c.stroke()
    }
    c.restore()
  })
  for(let m=0;m<2;m++){
    const x=-5.674+m*2.954,w=2.443
    front.bar(x,x+w,6.971,23.304,0x43275d,.091,.192)
    const p=(u,v)=>q(x+u*w,.289,v)
    curls([p(0,6.986),p(1,6.986),p(1,10.421),p(0,10.421)])
    curls([p(1,23.281),p(0,23.281),p(0,20.842),p(1,20.842)])
    front.sign(x+.197,x+w-.197,7.342,22.758,m?'神仙湖畔聚天下英才':'梧桐樹下參古今學術','',
      {fg:'#f6dc87',serif:true,vertical:true,font:'600'},.314)
  }
  front.sign(-5.114,-.806,5.292,6.895,'樂天樓','Le Tian Building',{fg:'#322e32',serif:true},.109)
}

function upperWindows(s,panes){
  const {post}=s
  const y=leTianLevels[2],head=y+3.628
  // At the two workshops the window spacings are pinned independently
  // to the reverse views, leaving a solid pier over the two tables.
  for(const z of [0,-depth]){
    let last=0
    for(const x of bays3){
      const w=1.217
      const l=x-w*.5,r=x+w*.5
      post(x,z,w+.04,.182,y+3.112,head+.074,milk)
      post(x,z,w+.04,.182,y-.09,y+.817,0xdfded9)
      if(l>last)post((last+l)*.5,z,l-last,.155,y-.044,head+.027,0xecece9)
      for(const u of [l,r])post(u,z,.062,.208,y+.785,y+3.119,glassFrame)
      post(x,z,w,.178,y+1.543,y+1.61,frame)
      panes.push([s.q(l,z,y+.794),s.q(r,z,y+.794),s.q(r,z,y+3.105),s.q(l,z,y+3.105)])
      last=r
    }
    post((width+last)*.5,z,width-last,.189,y-.066,head+.012,milk)
  }
}

function facade(s,panes,ribbon){
  const {post,q}=s
  const front=edge(s,[0,0],[width,0])
  const outline=[[end,0],[width,0],[width,-depth],[end,-depth]]
  const bays=[end,...doors.flatMap(x=>[x-.982,x+.982]),width]
  for(let b=0;b<bays.length-1;b+=2){
    const l=bays[b],r=bays[b+1],n=Math.round((r-l)/1.458)
    for(let j=0;j<n;j++){
      const a=l+(r-l)*j/n,x=l+(r-l)*(j+1)/n
      front.pane(a,x,.376,4.691,0x92bbc2,.043)
      front.panel(a+.047,x-.047,1.342,4.591,0xa6c7c8,.078)
      post(a,.086,.086,.132,.19,4.8,glassFrame)
    }
  }
  for(const u of [9.846,23.366,30.244,43.694,50.39])
    post(u,.137,.341,.351,.364,4.865,0xe7e5e1)
  front.bar(end,width,4.586,4.817,glassFrame,.172,-.042)
  for(const x of doors){
    porch(s,x,panes)
    for(const j of signs)post(x+j*.998,-.015,.093,.183,3.543,4.657,glassFrame)
    panes.push([q(x-.975,0,3.613),q(x+.975,0,3.613),q(x+.975,0,4.639),q(x-.975,0,4.639)])
  }
  upperWindows(s,panes)
  // The west service bay is a closed volume, independent of the walkable
  // stair core. Continue the front and rear across the banner return.
  post(end*.5,-depth*.5,-end,depth-.187,-2.661,top,0xeeeeea,0xaeacac)
  for(const a of [0,1,2,3]){
    const e=edge(s,outline[a],outline[(a+1)%4]),long=a%2===0
    if(a!==0){
      e.bar(0,e.w,-2.477,4.752,0x729498,.131,-.145)
      e.curtain(.048,4.717,1,1.452,{fins:.073,trim:glassFrame,light:2})
    }
    for(const [y,Y] of long?[[4.714,leTianLevels[2]],[leTianLevels[2]+3.626,top]]:[[4.714,top]]){
      e.bar(0,e.w,y,Y,0xebe8e5,.167,-.173)
      e.panel(.004,e.w-.004,y,Y,'porcelain',.018,0xfafafb)
    }
    if(long){
      const l=a?1.038:-end+.084,r=a?width-1.065:e.w-1.187
      if(a===0){
        for(let j=0;j<8;j++){
          const u=-end+.157+6.827*j
          for(const [lo,h] of [[6.274,2.597],[14.89,1.892],[18.601,2.438]]){
            e.panel(u-.049,u+5.857,lo,lo+h,'porcelain',.071,0xc6c5c6)
            for(const dx of [.844,3.507]){
              const x=u+dx
              e.reveal(x-.597,x+.597,lo+.008,lo+h-.019,.112,0x9aafba,frame,1,.121)
              e.panel(x-.591,x+.59,lo+h*.53,lo+h*.53+.061,frame,.251)
            }
          }
        }
      }else{
        ribbon(e,l,r,16,6.32,1,4.682)
        ribbon(e,l,r,16,14.779,2,4.087)
      }
    }else ribbon(e,.75,e.w-.971,8,6.307,4,4.134)
  }
  inscriptions(front)
  for(let i=0;i<7;i++)post(10.12+i*3,-depth-1.424,.127,.12,-.742,6.564,frame)
  post(19.113,-depth-1.35,18.557,3.227,6.541,6.714,metal,0x95a6b2,0,true)
  parapet(s,outline,top,0xd5d4cf,.29,.44)
  roofPlant(s,18.42,-15.613,8.922,4.734,top+.028,4)
  s.k.flush('Le Tian · walls, operable windows and three portals')
}

function exterior(s){
  const {post,k}=s
  s.patch(22.197,8.516,68.53,17.234,'redPavers',.23,0xe0cbe1)
  s.patch(30.173,2.016,49.161,5.124,'redPavers',.242,0xe0cbe1)
  post((width+end)/2,.908,width-end+.017,1.781,-.476,.364,0xbcb9ae)
  s.patch((width+end)/2,.906,width-end+.017,1.787,'granite',.373)
  for(const [a,b] of [[11.744,5.818],[18.863,3.528],[13.199,7.697],[24.482,1.981]]){
    const c=room(s,a,b,0,.241)
    column(c,0,0,.354,0,.029,0xd6cdbe,20)
    column(c,0,0,.292,.026,.032,0xb3b1ab,20)
    c.patch(0,0,.394,.421,'grill',.037)
  }
  for(const [a,b] of [[[12.536,20.44],[12.536,6.941]],[[12.536,6.941],[16.143,6.941]],[[16.143,6.941],[16.143,1.872]]])
    s.stripe(a,b,.448,'tactile',.258,0xf0e4cb)
  for(const [x,z] of [[12.536,6.941],[16.143,6.941],[16.143,1.976]])
    s.patch(x,z,.448,.448,'tactileStop',.264,0xfbf0da)
  for(const x of doors){
    s.patch(x,.691,2.208,1.112,'grill',.379,0x8a8891)
    post(x-1.123,.199,.148,.027,2.119,2.348,0xecf0ed)
    post(x-1.123,.216,.116,.018,2.191,2.299,0xa22b36)
  }
  for(const x of [-5.317,-2.488,5.579,7.22,8.955,11.331,12.838,18.689,19.38,20.138,21.511,23.83,25.97,28.198,29.933,32.137,38.522,40.67,44.813])
    azalea(room(s,0,0,0,.369),x,.821,.314+.023*Math.sin(x))
  for(const u of [-7.142,-15.821]){
    post(u,2.826,.207,.217,-.334,3.423,aluminium)
    post(u,2.826,.219,.22,1.437,3.431,ceiling)
  }
  k.flush('Le Tian · hoods, brick and tactile pavement')
}

export function leTianBuilding(k,ribbon){
  const base=site(k,lowerGrid,56.4),[u,v,yaw]=leTianFrame
  const s=room(base,u,v,yaw),panes=[]
  decks(s)
  facade(s,panes,ribbon)
  exterior(s)
  // The two routes start at the VR 27 camera. They share a threshold
  // before separating at the stair and meet in the gallery on 3F.
  const [first,,third]=leTianLevels
  k.passage('Le Tian · turn at tactile strip',s.q(13.391,10.939,.242),
    s.q(12.536,6.941,.258),s.q(doors[1],6.941,.258),s.q(doors[1],4.545,.24))
  for(const [name,x,z] of [['to lift',19,-6.656],['to stairs',4.581,-6.536]])
    k.passage('Le Tian · '+name,s.q(doors[1],-3.776,.386),s.q(x,-3.776,first),s.q(x,z,first))
  k.passage('Le Tian · second landing',s.q(4.469,-8.535,leTianLevels[1]),s.q(4.58,-6.536,leTianLevels[1]))
  k.passage('Le Tian · third landing',s.q(4.469,-8.535,third),s.q(4.469,-12.383,third),s.q(14.017,-12.383,third))
  creatorRooms(room(s,0,0,0,leTianLevels[2]),panes,bays3)
  entranceGlass(k,panes,'Le Tian · glass')
}
