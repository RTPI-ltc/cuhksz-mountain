// Cases and appliances shared by the teaching block counters. Keep the
// glass doors, the joints around them and the stocked shelves separate.
import {pi,signs} from './site.js'
import {milk,frame,metal} from './envelope.js'
import {column,beam} from './spatial.js'
import {room} from './community-rooms.js'
import {cafePanel} from './cafe-art.js'
const black=0x252429,steel=0xb8b4b0,cream=0xfff2db
const fruit=[0xb97336,0xe79a53,0xb14348,0x5e2f2b,0xe0cf9b,0x7d552e,0xe5a66b]
export function pastry(s,x,z,width,base,top,panes,rows=3,sill=.457){
  const g=room(s,x,z,0,base),{post,q}=g,h=top-base,w=width/2
  post(0,-.341,width,.759,0,sill,black)
  post(0,-.345,width-.05,.587,sill-.024,sill+.024,frame)
  post(0,-.72,width,.067,sill-.006,h-.04,steel)
  post(0,-.342,width+.022,.763,h-.032,h,metal,black,0,true)
  const lights=h-.039
  g.diffuser(0,-.158,lights,width-.092,.029,1.46,h-.18,.443)
  for(const side of signs){
    post(side*(w-.015),-.35,.036,.734,sill-.014,h,black)
    post(side*(w-.029),.023,.032,.036,sill+.001,h,steel)
  }
  post(0,.029,.025,.03,sill-.009,h,metal)
  panes.push([q(-w,.042,sill+.001),q(w,.042,sill+.001),q(w,.042,h-.029),q(-w,.042,h-.029)])
  const n=Math.round((width-.054)/.277)
  for(let j=0;j<rows;j++){
    const y=sill+.021+(h-sill-.04)*j/rows
    post(0,-.342,width-.046,.657,y,y+.025,0x827369,metal)
    post(0,-.017,width-.029,.025,y+.026,y+.041,0xf3deaf)
    for(let m=0;m<n;m++){
      const a=(m-(n-1)/2)*(width-.071)/n,c=fruit[(j*3+m*2)%7]
      post(a,-.093,.124,.008,y+.041,y+.098,cream)
      post(a,-.083,.073,.014,y+.067,y+.078,black)
      for(let d=0;d<2;d++){
        const v=-.231-d*.233
        if(j===1){
          column(g,a,v,.089,y+.027,y+.121,c,9,.102)
          column(g,a,v,.108,y+.119,y+.143,0xffe6be,9)
          column(g,a+.012,v,.023,y+.14,y+.176,0x982522,6,.007)
        }else{
          post(a,v,.181,.171,y+.025,y+.106,c)
          post(a,v,.187,.176,y+.106,y+.122,j?0x703b35:0xe3a14a)
          post(a,v,.184,.173,y+.062,y+.075,0xffebb8)
          post(a,v+.009,.069,.052,y+.118,y+.147,cream,cream,.466)
        }
      }
    }
  }
}

export function cooler(s,x,z,w,b,h,panes){
  const g=room(s,x,z,0,b),{post,q}=g,u=w/2
  for(const m of signs)for(const d of [-.122,-.765])
    column(g,m*(u-.086),d,.046,.006,.09,black,6)
  post(0,-.422,w,.878,.085,.358,milk)
  post(0,-.83,w,.114,.348,h,cream)
  post(0,-.405,w,.853,h-.312,h,milk,cream,0,true)
  for(const a of [-1,0,1]){
    post(a*(u-.028),-.43,.056,.92,.342,h-.281,milk)
    post(a*(u-.028),.057,.062,.039,.349,h-.264,steel,metal)
    if(a)post(.084*a,.087,.026,.075,.997,1.494,metal)
  }
  for(const a of signs)for(let i=0;i<6;i++)
    post(a*u*.438,.026,u*.673,.02,.127+i*.033,.145+i*.033,0x858484)
  g.sign([-u+.102,.085],[u-.093,.085],h-.256,h-.03,'CLASSY·KISS  卡士','',{fg:'#a8875d',bg:'#fffaf2',serif:true})
  const step=(h-.676)/5
  for(let i=0;i<5;i++){
    const y=.358+i*step
    post(0,-.361,w-.078,.709,y,y+.022,steel,milk)
    post(0,.019,w-.065,.043,y+.01,y+.048,0xe1ead8)
    post(0,-.404,w-.055,.686,y+step-.051,y+step-.044,0xfff5dd)
    for(const a of signs)for(let j=0;j<4;j++){
      const U=a*(.112+j*(u-.166)/4),tone=[0x745d4a,0xa04343,0x82a06a,0xc9d79b,0x548388][(i+Math.abs(j-2))%5]
      const Y=y+.137+(i%3)*.024
      column(g,U,-.126,.062,y+.024,Y,cream,7,.065)
      column(g,U,-.126,.067,Y-.082,Y-.037,tone,7,.068)
      column(g,U,-.126,.065,Y,Y+.046,milk,7,.035)
      column(g,U,-.126,.039,Y+.046,Y+.076,tone,7)
      post(U,.043,.061,.019,y+.016,y+.038,j%2?0x70a475:0xb5536a)
    }
  }
  g.diffuser(0,-.198,h-.318,w-.183,.051,1.38,h-.3,.817)
  panes.push([q(-u,.038,.355),q(u,.038,.355),q(u,.038,h-.306),q(-u,.038,h-.306)])
}

// A wall fan with a bracket, a pitched housing and a basket guard.
export function fan(g,x,z,y,direction=-.55){
  const f=room(g,x,z,direction,y),{q,k}=f
  const rim=(a,r,v)=>q(r*Math.cos(a),v,r*Math.sin(a))
  beam(k,q(.088,-.215,.169),q(0,-.092,0),.072,.062,metal)
  for(let i=0;i<26;i++){
    const a=i*pi/13,b=a+pi/13
    for(const r of [.166,.251]){
      beam(k,rim(a,r,.077),rim(b,r,.077),.009,.009,black)
    }
    beam(k,rim(a,.037,.096),rim(a,.247,.077),.004,.004,black)
    if(i%2===0)beam(k,rim(a,.247,.077),rim(a,.254,-.072),.006,.006,black)
  }
  for(let i=0;i<5;i++){
    const a=i*.4*pi
    k.quad(rim(a,.011,0),rim(a+.106,.19,.016),rim(a+.602,.227,.039),rim(a+.998,.019,.016),0x534a3c)
  }
  f.post(0,.062,.069,.102,-.033,.033,frame)
}

export function chalkBoards(s,xs,z,lo,hi,w){
  for(const [j,x] of xs.entries()){
    s.post(x,z,w,.068,lo,hi,0xb48144)
    cafePanel(s,x,z+.037,w-.049,[lo+.028,hi-.034],j%3)
    s.post(x,z+.012,.042,.036,hi,hi+.133,metal)
    s.post(x,z+.026,.135,.056,hi-.016,hi+.041,black)
  }
}
