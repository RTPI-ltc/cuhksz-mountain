import {onShelf,cutShelf} from './court-cut.js'
// Clip each projected paving panel to the two actual faces of every terrain
// cell it touches. This keeps strips and large plaques on exactly the same
// plane as the ground, including at grade breaks and on steep hillsides.
function clip(P,i,threshold,upper){
  if(!P.length)return []
  const out=[]
  const coord=p=>i===2?p[0]+p[1]:p[i]
  let a=P.at(-1),d=coord(a)-threshold
  for(const b of P){
    const e=coord(b)-threshold
    if((d<0&&e>0)||(d>0&&e<0)){
      const r=d/(d-e)
      out.push(a.map((v,j)=>v+(b[j]-v)*r))
    }
    if(upper?e>=0:e<=0)out.push(b)
    a=b;d=e
  }
  return out
}
export function terrainPanels(grid,heights){
  const {x,z,size,knots}=grid
  const x0=x[1],z0=z[1],start=size*knots[1],end=size*knots[2]
  const dx=(x[2]-x0)/(end-start),dz=(z[2]-z0)/(end-start)
  function drape(poly,local,height,emit){
    const P=poly.map(([e,s],i)=>[start+(e-x0)/dx,start+(s-z0)/dz,...local[i]])
    const u=P.map(p=>p[0]),v=P.map(p=>p[1])
    const left=Math.floor(Math.min(...u)),right=Math.floor(Math.max(...u))
    const top=Math.floor(Math.min(...v)),bottom=Math.floor(Math.max(...v))
    if(left<start||right>=end||top<start||bottom>=end)return false
    function render(A,i,j,upper){
      if(A.length<3)return
      const k=j*(size+1)+i,a=heights[k],b=heights[k+1],c=heights[k+size+1],d=heights[k+size+2]
      const pts=A.map(([x,z])=>{
        const X=x-i,Z=z-j
        const h=upper?d+(c-d)*(1-X)+(b-d)*(1-Z):a+(b-a)*X+(c-a)*Z
        return [x0+(x-start)*dx,h+height,z0+(z-start)*dz]
      })
      const uv=A.map(p=>p.slice(2))
      const tri=[]
      for(let t=1;t<pts.length-1;t++){
        const [a,,b]=pts[0],[c,,d]=pts[t],[e,,f]=pts[t+1]
        const area=(c-a)*(f-b)-(d-b)*(e-a)
        if(Math.abs(area)>.0000001)tri.push(area<0?[0,t,t+1]:[0,t+1,t])
      }
      if(!tri.length)return
      if(onShelf(pts[0][0],pts[0][2]))cutShelf(pts,uv,tri,emit,height)
      else emit(pts,uv,tri)
    }
    for(let i=left;i<=right;i++){
      let A=left===right?P:clip(clip(P,0,i,true),0,i+1,false)
      if(A.length<3)continue
      for(let j=top;j<=bottom;j++){
        let Q=top===bottom?A:clip(clip(A,1,j,true),1,j+1,false)
        if(Q.length<3)continue
        render(clip(Q,2,i+j+1,true),i,j,true)
        render(clip(Q,2,i+j+1,false),i,j,false)
      }
    }
    return true
  }
  // Cut long retaining edges and railings at the same grid changes. The
  // third family of lines is the diagonal separating a cell's two faces.
  drape.cuts=([e,s],[E,S])=>{
    const a=(e-x0)/dx,b=(s-z0)/dz,c=(E-x0)/dx,d=(S-z0)/dz
    if(Math.min(a,b,c,d)<0||Math.max(a,b,c,d)>=end-start)return [0,1]
    const cut=[0,1]
    for(const [lo,hi] of [[a,c],[b,d],[a+b,c+d]]){
      const first=Math.floor(Math.min(lo,hi))+1,last=Math.max(lo,hi)
      for(let n=first;n<last;n++)cut.push((n-lo)/(hi-lo))
    }
    return cut.sort((u,v)=>u-v).filter((t,i,list)=>i===0||t-list[i-1]>1e-7)
  }
  return drape
}

// Clip a raised grass bed where it fades back into the surrounding
// terrain. Keep the triangular intersection and a narrow seam instead
// of letting overlapping green surfaces shimmer along the boundary.
export function turf(k,pts,uv,tint){
  const {art,at}=k
  if(!at.drape)return art.floor('lawn',pts,uv,tint,true)
  const [w,h]=art.surfaces.lawn
  for(const idx of [[0,1,2],[0,2,3]]){
    const all=idx.map(i=>[pts[i][0],pts[i][2]])
    const attrs=idx.map(i=>[...uv[i],pts[i][1]])
    at.drape(all,attrs,0,(p,local)=>{
      const P=local.map(([u,v,y],i)=>[y-p[i][1],p[i][0],y,p[i][2],u/w,-v/h])
      const C=clip(P,0,.004,true)
      if(C.length<3)return
      const xyz=C.map(c=>c.slice(1,4)),tex=C.map(c=>c.slice(4))
      const tri=[]
      for(let j=1;j<C.length-1;j++){
        const [x,,z]=xyz[0],[X,,Z]=xyz[j],[U,,V]=xyz[j+1]
        const det=(X-x)*(V-z)-(U-x)*(Z-z)
        if(Math.abs(det)>1e-6)tri.push(det<0?[0,j,j+1]:[0,j+1,j])
      }
      if(tri.length)art.put('lawn',xyz,tex,tint,tri,false)
    })
  }
}
