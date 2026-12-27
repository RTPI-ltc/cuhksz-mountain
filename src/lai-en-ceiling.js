// VR 264. The exposed service routes, cassette units and spot rails
// follow different grids. The return below the college has a lower slab.
import {beam,column} from './spatial.js'
import {signs} from './site.js'
import {metal} from './envelope.js'

const enamel=0xf3f2e8,pipe=0xe7e3d6,joint=0xb7b5aa
function cassette(f,x,v,h){
  const {post}=f
  post(x,v,.656,.659,h+.013,h+.218,0xddd9cd,enamel,0,true)
  post(x,v,.829,.819,h,h+.061,enamel,enamel,0,true)
  for(const side of signs){
    post(x+side*.348,v,.049,.567,h-.021,h+.008,0x585a55)
    post(x,v+side*.35,.568,.049,h-.021,h+.008,0x585a55)
    post(x+side*.324,v,.021,.54,h-.026,h-.015,0xa8a69c)
    post(x,v+side*.326,.546,.021,h-.026,h-.015,0xb4b3a8)
  }
  post(x,v,.534,.542,h-.018,h+.002,0x686961)
  for(let i=-7;i<=7;i++){
    post(x,v+i*.034,.521,.009,h-.026,h-.017,0xd7d6ce)
    if(i%2)post(x+i*.034,v,.009,.519,h-.026,h-.017,0xc5c2bd)
  }
  post(x+.269,v-.311,.059,.057,h-.029,h,0x4a4b49)
  post(x+.334,v-.318,.039,.011,h-.029,h-.011,0xbbdc85)
}

function line(f,a,b,w,c=pipe){
  beam(f.k,f.q(...a),f.q(...b),w,w,c)
}
function rail(f,x,z,Z,y,top,n,side=false){
  const {post,diffuser}=f,d=Z-z
  post(x,z+d/2,.042,d,y,y+.049,enamel)
  post(x,z+d/2,.017,d,y-.005,y+.002,0x474746)
  for(let i=0;i<n;i++){
    const t=z+(i+.341)*d/n
    post(x,t,.014,.019,y-.071,y+.017,metal)
    column(f,x,t,.044,y-.191,y-.041,enamel,8)
    column(f,x,t,.036,y-.198,y-.19,0xfff8e3,8)
    diffuser(x,t,y-.2,.073,.076,3.198,2.213,.73)
    post(x,t+.13,.009,.009,y+.044,top,joint)
  }
  if(side)post(x-.069,z+.033,.172,.044,y+.093,y+.134,metal)
}

export function laiEnCeiling(f,H){
  const {post}=f
  // Main rails run perpendicular to the window exhibition.
  for(const x of [2.649,5.234,8.127,10.062,12.021])
    rail(f,x,-15.182,-4.037,2.638,H,5)
  for(const x of [15.073,18.584,21.804,23.979])
    rail(f,x,x>21?-13.49:-15.218,-5.733,2.513,2.688,5,true)
  // Longer rail and conduits turn along the bar towards the mosaic.
  for(const [z,a,b,h] of [[-13.952,11.981,23.374,2.467],[-14.657,12.027,19.579,2.491]]){
    post((a+b)/2,z,b-a,.049,h,h+.048,enamel)
    post((a+b)/2,z,b-a,.018,h-.006,h,0x78766a)
    for(let x=a+.616;x<b;x+=1.934){
      post(x,z,.014,.017,h-.041,2.687,joint)
      column(f,x,z,.041,h-.161,h-.017,enamel,8)
      column(f,x,z,.034,h-.165,h-.16,0xfff0ba,8)
    }
  }
  for(const x of [6.904,10.844,14.789]){
    for(const z of x>12?[-13.422]:[-13.187,-10.072,-6.427]){
      const h=x>12?2.509:2.712
      cassette(f,x,z,h)
      // Paired copper supply and drain lines enter the box from the side.
      for(const [dz,w] of [[.058,.043],[-.056,.028]])
        line(f,[x-.354,z+dz,h+.117],[x-1.77,z+dz,h+.117],w)
      post(x-1.776,z,.083,.189,h+.083,h+.158,joint)
    }
  }
  cassette(f,20.152,-13.198,2.482)
  for(const x of [4.536,8.646,12.288]){
    post(x,-9.473,.219,12.559,2.681,H,pipe,pipe,0,true)
    post(x-.162,-10.32,.076,10.291,2.808,2.88,enamel)
    for(const j of [-14.785,-11.973,-9.243,-6.318]){
      post(x-.148,j,.149,.052,2.78,2.915,joint)
      post(x-.118,j,.012,.012,2.868,H,metal)
    }
  }
  post(7.317,-12.736,10.558,.131,2.771,H,enamel,enamel,0,true)
  post(7.093,-6.317,10.829,.168,2.794,H,enamel,enamel,0,true)
  // A leg of the ventilation duct elbows above the row of posters.
  post(4.114,-9.773,.564,10.379,2.743,H,pipe,pipe,0,true)
  post(5.757,-15.057,3.846,.41,2.743,H,pipe,pipe,0,true)
  for(const x of [5.798,7.335])for(let i=-3;i<4;i++)
    post(x+i*.067,-15.057,.031,.337,2.727,2.745,joint)
  for(const x of [5.067,9.189,11.747]){
    post(x,-9.21,.042,11.92,2.868,2.914,enamel)
    for(const z of [-14.401,-11.692,-8.251,-5.085]){
      post(x,z,.014,.014,2.91,H,metal)
      column(f,x,z,.039,2.819,2.868,joint,7)
      column(f,x,z,.026,2.789,2.831,0xbe684e,6,.014)
    }
  }
  for(const [a,b,z,h,d] of [[3.25,12.536,-12.556,2.761,.095],[3.819,12.313,-11.983,2.806,.037],
    [10.557,22.678,-12.701,2.56,.078],[12.723,22.721,-13.713,2.578,.031]]){
    const end=[b,z,h]
    line(f,[a,z,h],end,d)
    line(f,end,[b,z,h<2.67?2.691:H],d)
    for(let x=a+.547;x<b;x+=2.027){
      post(x,z,.054,d+.023,h-d*.67,h+d*.67,joint)
      post(x,z,.012,.012,h+d*.56,h<2.67?2.688:H,metal)
    }
  }
}
