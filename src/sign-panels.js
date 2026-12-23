import * as T from 'three'

// Each side has its own typography. Pack all 24 faces on one sheet and
// build a second, solid mesh for the metal edges and the folded window.
// A close-up therefore costs two draws regardless of the number of blades.
export function streetPanels(parent,count,edge,surface){
  const sheet=document.createElement('canvas')
  const pad=8,W=768,H=256,top=448
  sheet.width=2*(W+pad*2)
  sheet.height=count*(H+pad*2)+top+pad*2
  const ctx=sheet.getContext('2d')
  const faces=[],uv=[],backs=[],legend=[]
  const triangles=[0,1,2,0,2,3]
  let row=0
  function panel(name,dir,angle,h,w,height,draw,header=false){
    const width=header?top:W,pixels=header?top:H
    const centre=header?0:dir*(.061+w/2)
    const depth=header?.021:.013,cs=Math.cos(angle),sn=Math.sin(angle)
    const pos=(x,y,z)=>[cs*x-sn*z,h+y,sn*x+cs*z]
    // The two shutters actually project out from the back of the frame.
    const crease=(x)=>header?Math.max(0,Math.abs(x)-w*119/top)*.45:0
    function solid(outline,thickness=depth){
      const profile=new T.Shape(outline.map(([u,v])=>new T.Vector2(
        centre+dir*w*(u/width-.5),height*(.5-v/pixels))))
      const body=new T.ExtrudeGeometry(profile,{depth:thickness*2,bevelEnabled:false})
      const a=body.attributes.position
      for(let j=0;j<a.count;j++){
        const x=a.getX(j)
        backs.push(...pos(x,a.getY(j),a.getZ(j)-thickness+crease(x)))
      }
      body.dispose()
    }
    if(header){
      solid([[104,108],[344,108],[344,379],[104,379]])
      for(const s of [-1,1])solid([[119,108],[208,67],[208,426],[119,379]].map(([x,y])=>[224+s*x,y]))
      // Split the title backing at the same hinges as the painted surface.
      // A single triangle spanning both folded ends would cross the type.
      for(const [a,b,c] of [[69,105,54],[105,343,99],[343,379,54]]){
        solid([[a,6],[b,6],[b,c],[a,c]],.018)
      }
    }else{
      solid([[5,57],[670,57],[762,155],[670,248],[5,248]])
    }
    legend.push(name)
    for(const side of [1,-1]){
      const s=surface(width,pixels)
      draw(s,dir*side)
      const tx=pad+(side===1?0:W+pad*2)
      const ty=pad+(header?count:row)*(H+pad*2)
      ctx.drawImage(s.cv,tx,ty)
      // Subdivide at hinge lines. Reverse the geometry but not the type.
      const spans=header?[0,105,343,448]:[0,W]
      for(let j=1;j<spans.length;j++){
        const left=spans[j-1],right=spans[j]
        const quad=[[left,pixels],[right,pixels],[right,0],[left,0]]
        for(const index of triangles){
          const [u,v]=quad[index],x=centre+side*w*(u/width-.5)
          faces.push(...pos(x,height*(.5-v/pixels),crease(x)+side*(depth+.0015)))
          uv.push((tx+u)/sheet.width,1-(ty+v)/sheet.height)
        }
      }
    }
    if(!header)row++
  }
  function finish(){
    if(count!==row)throw Error('Incomplete city sign')
    const map=new T.CanvasTexture(sheet)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=8
    function mesh(name,points,material,texture){
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(points,3))
      if(texture)g.setAttribute('uv',new T.Float32BufferAttribute(texture,2))
      g.computeVertexNormals()
      const m=new T.Mesh(g,material)
      m.name=name
      parent.add(m)
      return m
    }
    const body=mesh('Window · metal edges',backs,new T.MeshLambertMaterial({color:edge}))
    body.castShadow=true
    const paint=mesh('Window · destination plates',faces,new T.MeshBasicMaterial({map,alphaTest:.4}),uv)
    paint.userData.destinations=legend
  }
  return {panel,finish}
}
