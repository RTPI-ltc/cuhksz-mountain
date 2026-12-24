import {edge,frame,milk,metal,parapet,roofPlant} from './envelope.js'
import {levels,gold,slate,ruby} from './student-plan.js'
import {beam} from './spatial.js'

const ash=0x969598,granite=0xafaeb0
// On the street the windows are deep slots in pale grey masonry. Keep
// actual gaps through the wall and thin panes in the occupied rooms.
function masonry(s,panes,a,b,from=0,to=6,size=1.67){
  const e=edge(s,a,b),{l,w}=e,n=Math.max(1,Math.round((w-.45)/size))
  function stone(x,X,y,Y){
    if(X<=x)return
    e.bar(x,X,y,Y,ash,.343,-.337,granite,true)
    e.panel(x,X,y,Y,'guideBrick',.014,0xecebf1)
  }
  for(let j=from;j<to;j++){
    const h=levels[j],H=levels[j+1],sill=h+(j<3?.754:.418),top=H-.574
    const pitch=(w-.389)/n
    stone(0,w,h-.322,sill)
    stone(0,w,top,H-.306)
    e.bar(.01,w-.01,H-.309,H-.252,0xc8c5c3,.061,-.019)
    let x=0
    for(let k=0;k<n;k++){
      const u=.195+(k+.5)*pitch,r=pitch*.219,X=u-r,B=u+r
      stone(x,X,sill,top)
      const pane=(v,y)=>l.q(v,-.174,y)
      panes.push([pane(X,sill),pane(B,sill),pane(B,top),pane(X,top)])
      for(const v of [X,B])e.bar(v-.036,v+.036,sill,top,frame,.079,-.21)
      for(const t of [sill+.047,top-.026,top-.585])
        e.bar(X,B,t-.035,t+.035,frame,.053,-.183)
      e.bar(X-.046,B+.046,sill-.018,sill+.036,metal,.431,-.307)
      if((k+j*3)%9===2)e.bar(X,B,top-.667,top,0x8e8e89,.047,-.286)
      x=B
    }
    stone(x,w,sill,top)
  }
  return e
}
export function perf(f,a,b,lo,H){
  const e=edge(f,a,b)
  const n=Math.max(1,Math.round(e.w/.982))
  e.bar(0,e.w,lo,H,ruby,.127,-.065)
  for(const m of [1,-1]){
    e.panel(.008,e.w-.008,lo,H,'perforated',.072*m)
    for(let i=0;i<=n;i++){
      const x=e.w*i/n
      e.bar(x-.022,x+.022,lo,H,0x743039,.067,m*.078-.033)
    }
    for(let y=lo+.047;y<H;y+=1.912)e.bar(.005,e.w-.005,y-.022,y+.022,0x772e38,.024,m*.079-.012)
  }
  return e
}

export function studentSkin(s,panes){
  const {k,post}=s
  k.art.area('Student Centre · street')
  const west=[297.617,-106.47],nw=[298.652,-36.891],east=[346.489,-105.071]
  const c=[314.071,-40.875],d=[330.272,-44.912],e=[343.306,-44.391]
  const L=levels
  const wall=z=>[298.652+(z+36.891)*.014876,z]
  masonry(s,panes,west,wall(-83.631))
  masonry(s,panes,wall(-83.631),wall(-77.019),0,4,1.485)
  masonry(s,panes,wall(-83.631),wall(-77.019),5,6)
  masonry(s,panes,wall(-77.019),wall(-69.617))
  masonry(s,panes,wall(-69.617),wall(-61.194),0,2)
  masonry(s,panes,wall(-69.617),wall(-61.194),5,6)
  // Above the outdoor tables the masonry turns into the light well.
  masonry(s,panes,wall(-61.194),nw,0,1)
  masonry(s,panes,wall(-54.158),nw,1)
  masonry(s,panes,wall(-61.194),[309.162,-61.194],2,6,1.726)
  perf(s,[309.162,-54.158],wall(-54.158),L[2]-.312,L[6])
  masonry(s,panes,[309.162,-54.158],[309.162,-61.194],2,6,1.806)
  for(const [x,X,i] of [[-69.617,-61.194,2],[-83.631,-77.019,4]]){
    const e=edge(s,wall(x),wall(X))
    e.bar(0,e.w,L[i]-.302,L[i]+.139,ash,.419,-.394)
    e.bar(0,e.w,L[5]-.47,L[5]-.311,ash,.411,-.409)
  }
  masonry(s,panes,nw,[306.122,-38.822])
  masonry(s,panes,[306.122,-38.822],c,1)
  masonry(s,panes,[306.122,-38.822],[310.489,-39.911],0,1)
  masonry(s,panes,c,[322.229,-43.148],4)
  masonry(s,panes,[322.229,-43.148],d,4)
  masonry(s,panes,d,e,3)
  // The angled bridge to the pond slips below the third floor.
  const bank=z=>[343.306+(-z-44.391)*.05246,z]
  masonry(s,panes,e,bank(-59.275),3)
  masonry(s,panes,bank(-59.275),bank(-76.581))
  masonry(s,panes,bank(-76.581),bank(-84.063),2,5)
  masonry(s,panes,bank(-84.063),east)
  const rear=x=>[x,-105.071+(x-346.489)*.028626]
  masonry(s,panes,east,rear(331.489))
  masonry(s,panes,rear(331.489),rear(311.097),0,5)
  masonry(s,panes,rear(311.097),west)
  const jamb=edge(s,bank(-76.585),bank(-84.054))
  for(const t of [.033,jamb.w-.166])jamb.bar(t,t+.151,.012,L[2],gold,5.862,-5.856)
  jamb.bar(0,jamb.w,L[2]-.662,L[2]-.312,gold,5.873,-5.87,gold,true)
  jamb.bar(0,jamb.w,.02,L[2]-.621,slate,.13,-5.78)
  jamb.curtain(.132,L[2]-.712,2,1.891,{d:-5.556,light:0})
  jamb.bar(0,jamb.w-.012,.032,L[0]-.004,ash,5.834,-5.832)
  jamb.l.patch(jamb.w*.5,-2.745,jamb.w-.147,5.98,'granite',L[0]+.012)
  jamb.bar(0,jamb.w,L[5]-.352,L[5]+.302,granite,.291,-.286)
  jamb.bar(0,jamb.w,L[5]+.302,L[6],gold,.22,-3.221)
  jamb.curtain(L[5]+.372,L[6]-.155,1,2.03,{d:-2.922})
  // The tall south opening has a yellow return beside the vertical
  // timber sunshade. Seen from the lotus pool, the pond fills the gap.
  const corner=edge(s,e,bank(-59.275))
  corner.bar(.01,14.919,L[3]-.629,L[3]-.303,ash,.47,-.426)
  corner.bar(6.493,14.887,.155,L[3]-.315,gold,.205,-.347)
  corner.panel(6.492,14.887,.212,L[3]-.382,'yellowTile',-.135)
  for(const [x,X] of [[7.104,8.695],[10.197,11.812],[12.959,14.542]]){
    for(let j=0;j<3;j++)corner.reveal(x,X,L[j]+.019,L[j+1]-.381,.171,0xdde3e9,0x473c43,1,-.096)
  }
  // Raised timber louvres on the south end. Leave the entrance
  // and bridge through to the colonnade clear on levels one and two.
  const fins=edge(s,[334.309,-44.707],[343.226,-44.439])
  for(let j=0;j<33;j++){
    const x=.094+j*.274
    fins.bar(x,x+.101,5.698,L[3]-.273,0xb88f69,.696,-.319)
  }
  for(const x of [338.861,343.059])post(x,-45.231,.582,.595,-5.238,L[3]-.016,milk)
  const name=edge(s,[337.671,-43.814],[344.026,-43.814])
  name.bar(0,name.w,4.961,5.719,granite,.415,-.08,milk,true)
  name.sign(.339,name.w-.322,5.074,5.613,'Student Centre','',{fg:'#222629'},.353)
  for(let j=3;j<34;j++){
    const x=336.341+.191*j
    post(x,-44.139,.067,.27,.161,4.953,0xb49172)
  }
  // Carry the fascia from the two sides rather than leaving isolated
  // stems hanging over the terrace parasols.
  const span=edge(s,[314.009,-40.99],[330.458,-44.986])
  span.bar(0,span.w,L[4]-.791,L[4]-.335,ash,.514,-.411,milk,true)
  post(335.838,-44.063,.711,.712,L[1]-.404,L[4]-.281,milk)
  // Horizontal bands and shallow wall slots on the back of the service cores.
  for(const [x,v,w,d] of [[304.47,-96.549,9.547,14.45],[339.636,-94.43,8.107,12.911],[304.412,-65.31,9.831,7.263]]){
    const y=L[6]
    s.patch(x,v,w,d,'roof',y+.028,0xd6d4d6)
    roofPlant(s,x,v,Math.min(w*.64,5.712),Math.min(d*.67,8.226),y+.046,3)
  }
  parapet(s,[west,wall(-61.194),[309.162,-61.194],[309.162,-54.158],wall(-54.158),nw,c,d,e,east,rear(331.489),[331.489,-77.016],[311.097,-77.016],rear(311.097)],L[6],ash,.337,.528)
  parapet(s,[[313.631,-68.42],[313.631,-52.359],[328.185,-52.359],[328.185,-68.42]],L[6],ash,.244,.329)
  // Short stone elevations on the two sides of the upper light well.
  masonry(s,panes,[328.184,-68.413],[328.184,-52.381],5,6,2.431)
  // A long return below the library link carries rainwater down to
  // the apron. The downpipe stops short of the pedestrian threshold.
  beam(k,s.q(343.466,-55.339,.312),s.q(343.457,-55.339,L[3]-.239),.142,.146,metal)
  k.flush('Student Centre · masonry piers, deep windows and timber shade')
}
