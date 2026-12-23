// Daylight seen through a curtain wall. Adjacent panes share one coordinate
// frame in the plane of the façade. There is no screen-space sliding as the
// visitor walks past. These are optical cues, not surveyed internal layouts.
import * as T from 'three'

export function windowSection(g,name,at){
  const {position:p,uv,normal:n}=g.attributes
  const data=new Float32Array(p.count*4)
  const family=/^Original campus/.test(name)?1:/^Library|Student Centre|Teaching|Research/.test(name)?2:
    /Concert|Music/.test(name)?3:/College|Diligentia|Harmonia|Muse|Ling|residences/.test(name)?4:
    /Sports|grandstand/.test(name)?5:/Administration|East Gate/.test(name)?6:
    /Surroundings|Yanlong|Longxiang|Longgang|University quadrangle/.test(name)?0:2
  if(family)for(let i=0;i<p.count-3;i+=4){
    const lo=p.getY(i),rise=p.getY(i+3)-lo
    const h=rise/(uv.getY(i+3)-uv.getY(i))
    const width=Math.hypot(p.getX(i+1)-p.getX(i),p.getZ(i+1)-p.getZ(i))
    if(!Number.isFinite(h)||h<1.02||width<.28||Math.abs(n.getY(i))>.06)continue
    const low=lo-at(p.getX(i),p.getZ(i))<2.72
    const depth=family===3?9:family===4?4.2:low?7.64:5.31
    for(let j=i;j<i+4;j++){
      data[j*4]=lo;data[j*4+1]=h
      data[j*4+2]=family;data[j*4+3]=low?depth:-depth
    }
  }
  g.setAttribute('section',new T.BufferAttribute(data,4))
}

export const roomShader=`
  varying vec4 room;
  // Trace the ray to the next jamb, lintel, sill or rear wall. A single
  // analytic intersection replaces a separate mesh behind every opening.
  vec3 transmitted(vec3 point,vec3 eye,vec3 normal,vec3 film,float dist,float facing,float door){
    if(room.y<.01||dist>161.)return film;
    float storey=room.y;
    float y=point.y-room.x;
    float row=floor(y/storey);
    y=mod(y,storey);
    float low=step(.1,room.w)*step(row,.1);
    float lecture=1.-step(.45,abs(room.z-2.));
    float concert=1.-step(.45,abs(room.z-3.));
    float dorm=1.-step(.45,abs(room.z-4.));
    float vintage=1.-step(.45,abs(room.z-1.));
    float athletic=1.-step(.45,abs(room.z-5.));
    float depth=abs(room.w);
    float width=mix(5.88-dorm*1.6,10.63,max(door,low))+concert*4.;
    vec3 tangent=vec3(normal.z,0.,-normal.x);
    float pos=dot(point,tangent)+34.61;
    float u=mod(pos,width);
    // Stable variation between floors, rather than mismatches at mullions.
    float key=fract(floor(pos/width)*.4157+floor(point.y-y+.26)*.7662);
    float upper=storey<2.35?.45:.091;
    float lower=storey<2.35?.82:.068;
    float height=storey+upper+lower;
    vec2 ray=vec2(dot(eye,tangent),eye.y)/max(.115,facing);
    vec2 back=vec2(u,y+lower);
    vec2 side=mix(back,vec2(width,height)-back,step(vec2(0.),ray))/max(vec2(.0001),abs(ray));
    float hit=min(min(side.x,side.y),depth);
    vec2 xy=back+hit*ray;
    float alpha=smoothstep(0.,1.78,hit);
    float aa=clamp((dist+hit)*.00172/max(.36,facing),.015,.24);
    float corner=min(min(xy.x,width-xy.x),min(xy.y,height-xy.y));
    float lum=.8+.28*key;
    vec3 wall=mix(vec3(.103,.117,.126),vec3(.247,.205,.168),concert+.32*lecture);
    vec3 behind=wall;
    if(hit>=depth-.0001){
      // Warm back wall, alternating full-height glazing and dark reveals.
      float cell=abs(fract(xy.x*.564)-.5);
      float recess=(1.-smoothstep(.275-aa*.56,.305+aa*.56,cell))
                   *smoothstep(.01,.05,xy.y/height)*(1.-smoothstep(.73,.76,xy.y/height));
      behind=mix(wall,mix(vec3(.013,.027,.036),vec3(.233,.289,.283),step(.53,key)),recess);
      behind*=.4+.6*smoothstep(.0,1.2,corner);
    }else if(side.y<side.x){
      if(ray.y>0.){
        vec2 grid=abs(fract(vec2(xy.x,hit)*vec2(.51,.432))-.5);
        float strip=1.-smoothstep(.03-aa*.48,.048+aa*.48,grid.x);
        strip*=1.-smoothstep(.30-aa*.49,.35+aa*.49,grid.y);
        vec3 ceiling=mix(vec3(.051,.067,.078),vec3(.137,.115,.088),concert);
        ceiling*=mix(.65,1.,smoothstep(.0,.19,min(min(xy.x,width-xy.x),depth-hit)));
        float on=clamp(.13+.87*max(low,step(.64,key))+.44*door,.0,1.);
        behind=ceiling+vec3(1.35,1.23,.96)*strip*on;
      }else{
        behind=vec3(.053,.065,.062)+vec3(.16,.19,.21)*exp(-hit*.67);
        behind*=.69+.31*smoothstep(.0,.46,min(xy.x,width-xy.x));
      }
    }else{
      behind=wall*mix(.31,.78,smoothstep(.1,.83,min(xy.y,height-xy.y)));
      behind*=mix(1.28,.58,hit/depth);
    }
    behind*=lum*(.41+.59*alpha);
    // A roller shade recessed just behind some upper casements.
    float blind=(1.-low)*step(.48,key)*smoothstep(.27+.69*(1.-key),.31+.69*(1.-key),(y+.22*ray.y)/storey);
    float fold=.91+.09*cos(16.*(pos+.22*ray.x))*(1.-smoothstep(26.,65.,dist));
    behind=mix(behind,mix(vec3(.223,.237,.212),vec3(.19,.185,.174),dorm)*fold,blind*.83);
    vec3 tint=mix(vec3(.82,.958,1.06),vec3(.59,1.09,.998),vintage);
    tint=mix(tint,vec3(1.,.939,.883),athletic);
    vec3 result=mix(film,behind*tint,.233+.22*low+.126*door+.052*concert);
    result+=vec3(.023,.089,.087)*vintage*(.18+low*.82)*(1.-door);
    result+=vec3(.022,.019,.018)*athletic;
    float contrast=(1.-smoothstep(72.,161.,dist))*smoothstep(.05,.51,facing);
    return mix(film,result,contrast);
  }
`
