import {edge,metal} from './envelope.js'

// The transparent faces are queued separately from the stone and metal.
export function clearRail(s,panes,a,b,h=0,pearl=0xebebe7){
  const e=edge(s,a,b),q=e.l.q,n=Math.ceil(e.w/1.57)
  e.bar(0,e.w,h-.06,h+.173,pearl,.227,-.103)
  for(let j=0;j<n;j++){
    const x=e.w*j/n,X=e.w*(j+1)/n
    panes.push([q(x+.014,0,h+.154),q(X-.014,0,h+.154),
      q(X-.014,0,h+1.213),q(x+.014,0,h+1.213)])
    e.bar(x-.032,x+.032,h+.113,h+1.228,metal,.081,-.051)
    for(const y of [h+.291,h+1.106])e.bar(x-.108,x+.108,y,y+.033,metal,.101,-.051)
  }
  e.bar(e.w-.026,e.w+.033,h+.106,h+1.263,metal,.082,-.048)
  e.bar(-.051,e.w+.036,h+1.214,h+1.282,metal,.088,-.044)
}
