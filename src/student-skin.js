import {edge,frame,milk,metal,parapet,roofPlant} from './envelope.js'
import {levels,gold,ruby,pondPortal,pondLoggia,pondRoof,pondBank as bank} from './student-plan.js'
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

// VR 20 and the pond elevation. The lower golden opening is beside the
// dining rooms. Higher up, the grey loggia occupies the last bay by the
// mountain. The rear of the vestibule is outside the published panorama.
function pondElevation(s,panes,e,end){
  const L=levels,{k,q}=s
  const {front:F,back:B,wall:X}=pondPortal
  const {front:J,back:K,wall:W}=pondLoggia
  const A=-59.275,R=-80.596,T=-87.291
  const run=(a,b,lo=0,hi=5)=>masonry(s,panes,bank(a),bank(b),lo,hi,1.678)
  masonry(s,panes,e,bank(A),3)
  run(A,F)
  run(F,B,2)
  run(B,R)
  run(R,T,0,3)
  run(T,J,0,4)
  run(J,K,0,1)
  run(J,K,3,4)
  run(K,end[1],0,4)
  // On each side the masonry returns to a glazed back wall. Split the
  // slab and the suspended ceiling at the same abutments as the jambs.
  for(const [z,i] of [[F,1],[B,-1]]){
    const a=[X,z],b=bank(z),f=edge(s,...(i<0?[a,b]:[b,a]))
    f.bar(0,f.w,L[0]-.013,L[2]-.303,gold,.187,-.171)
    f.panel(.002,f.w-.009,L[0],L[2]-.331,'yellowTile',.027)
    f.bar(i<0?f.w-.129:0,i<0?f.w:.129,L[0],L[2]-.308,ash,.247,-.168)
  }
  const jamb=edge(s,[X,F],[X,B])
  const t=L[2]-.344
  jamb.bar(.018,jamb.w-.018,t-.096,t,granite,4.907,0,granite,true)
  jamb.bar(0,jamb.w,L[1]-.321,L[1]+.074,0x67665e,.336,-.269)
  jamb.bar(0,jamb.w,L[0],L[1]-.316,0x37332f,.163,-.324)
  jamb.curtain(L[0]+.048,L[1]-.35,1,1.389,{trim:frame,fins:.108,light:0})
  jamb.curtain(L[1]+.097,t-.113,1,1.397,{trim:0x62554b,fins:.107,light:0})
  jamb.bar(0,jamb.w,2.855,3.073,frame,.163,.055)
  for(const j of [-1,1])jamb.bar(jamb.w*.5+j*.127-.021,jamb.w*.5+j*.127+.021,1.186,1.896,milk,.086,.17)
  s.patch(347.077,(F+B)/2,5.761,F-B,'granite',.198)
  s.patch(344.947,(F+B)/2,.671,F-B-.031,'ash',.223)
  k.passage('Student Centre · pond to golden portal',q(355.313,-55.459,.142),
    q(348.231,-55.831,.144),q(347.611,(F+B)/2,.172),q(X+1.106,(F+B)/2,.224))
  // Double-height grey loggia with a stone parapet, ceiling and returns.
  const l=edge(s,[W,J],[W,K])
  l.bar(0,l.w,L[1]-.046,L[3]-.314,0x77757a,.217,-.237)
  for(const z of [J,K]){
    const u=bank(z)[0]
    s.post((u+W)/2,z,u-W,.176,L[1]-.049,L[3]-.286,0x999792)
  }
  l.bar(.011,l.w-.019,L[3]-.443,L[3]-.313,ash,4.992,-.014,ash,true)
  l.bar(.013,l.w-.016,L[1]-.064,L[1]+1.229,0x908d8b,.276,4.612,granite)
  l.curtain(L[1]+.184,L[3]-.628,2,1.752,{trim:frame,light:0,fins:.092})
  // An L of wine-red perforated metal wraps the upper activity rooms.
  // The upper gallery is set behind the stone face along this edge.
  perf(s,bank(R),bank(T),L[3]-.302,L[5]+.226)
  perf(s,bank(T),end,L[4]-.309,L[5]+.226)
  masonry(s,panes,pondRoof[0],pondRoof[1],5,6,2.114)
  masonry(s,panes,pondRoof[1],pondRoof[2],5,6,2.114)
  // Stay within the slanted edge instead of overhanging it at the back.
  const inset=z=>[bank(z)[0]-.213,z]
  s.fill([[341.077,-104.816],[341.077,-89.612],inset(-89.612),inset(-104.816)],
    'roof',L[5]+.022,0xcbc4b9)
  const cap=edge(s,bank(A),bank(R))
  cap.bar(.013,cap.w,L[5]-.293,L[5]+.258,ash,.486,-.446,granite)
  const deck=edge(s,bank(-62.071),bank(-67.994))
  deck.l.post(deck.w*.5,-1.661,deck.w,3.146,L[5]-.099,L[5]+.037,granite)
  deck.l.rail([.021,-.131],[deck.w-.027,-.131],L[5]+.071,1.01,metal)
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
  pondElevation(s,panes,e,east)
  const rear=x=>[x,-105.071+(x-346.489)*.028626]
  masonry(s,panes,east,rear(331.489),0,5)
  masonry(s,panes,pondRoof[2],rear(331.489),5,6)
  masonry(s,panes,rear(331.489),rear(311.097),0,5)
  masonry(s,panes,rear(311.097),west)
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
  for(const [x,v,w,d] of [[304.47,-96.549,9.547,14.45],[336.493,-94.43,7.539,12.911],[304.412,-65.31,9.831,7.263]]){
    const y=L[6]
    s.patch(x,v,w,d,'roof',y+.028,0xd6d4d6)
    roofPlant(s,x,v,Math.min(w*.64,5.712),Math.min(d*.67,8.226),y+.046,3)
  }
  parapet(s,[west,wall(-61.194),[309.162,-61.194],[309.162,-54.158],wall(-54.158),nw,c,d,e,...pondRoof,rear(331.489),[331.489,-77.016],[311.097,-77.016],rear(311.097)],L[6],ash,.337,.528)
  parapet(s,[[313.631,-68.42],[313.631,-52.359],[328.185,-52.359],[328.185,-68.42]],L[6],ash,.244,.329)
  // Short stone elevations on the two sides of the upper light well.
  masonry(s,panes,[328.184,-68.413],[328.184,-52.381],5,6,2.431)
  // A long return below the library link carries rainwater down to
  // the apron. The downpipe stops short of the pedestrian threshold.
  beam(k,s.q(343.466,-55.339,.312),s.q(343.457,-55.339,L[3]-.239),.142,.146,metal)
  k.flush('Student Centre · masonry piers, deep windows and timber shade')
}
