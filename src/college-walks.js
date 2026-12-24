// The name on both white roofs is College Bus Station. Start at the
// Muse shelter. The same walkable points feed the pedestrian route and
// the geometry regression, ending at the existing restaurant walk-ins.
import {site} from './site.js'
import {museFrame} from './streetscape.js'
import {collegeFrame} from './dili-facades.js'
import {orders} from './dining.js'

export function collegeWalks(model,k){
  const m=site(k,museFrame),d=site(k,collegeFrame)
  const p=(u,v)=>m.q(u,v,.216),q=(u,v)=>d.q(u,v,.173)
  const point=(n,j=0)=>k.pickups.get(orders[n-1].shop).stages[0].points[j]
  const stop=p(48.921,-10.774)
  const fork=p(42.079,-69.181)
  const opposite=q(42.181,8.119)
  const cross=[p(50.134,2.642),p(49.932,4.601),p(55.943,4.591),p(61.16,4.597),q(17.62,7.967)]
  const gate=[stop,q(3.552,24.133),q(3.552,22.545),q(12.739,22.566),...cross,q(10.19,7.939),q(1.489,8.126),point(11)]
  const north=[stop,p(48.93,-18.859),p(47.33,-24.629),p(47.33,-37.683),p(47.291,-49.628),
    p(44.812,-60.841),fork]
  const tea=[...north,p(44.473,-69.413),p(49.237,-70.61),p(53.919,-72.016),point(23)]
  const wind=[...north,p(40.246,-77.827),p(37.058,-88.299),p(34.201,-97.164),
    p(31.55,-105.529),p(31.624,-108.04),p(36.832,-109.648),p(41.995,-111.237),
    p(41.215,-115.11),p(42.632,-119.092),p(46.158,-120.927),p(44.516,-126.214),p(42.899,-131.864),point(4,3)]
  const muse=[stop,q(3.552,24.133),q(3.552,22.545),q(12.739,22.566),p(50.134,2.642),p(48.641,11.214),p(46.578,15.228),
    p(34.615,15.211),p(23.688,14.951),p(17.817,12.89),p(15.742,9.388),p(11.778,-8.562),
    p(9.453,-15.82),p(6.321,-18.083),p(-6.891,-18.39),p(-8.77,-21.464),p(-10.082,-26.123),point(6,3)]
  const link=[opposite,q(39.62,7.991),q(33.029,7.846),q(24.569,7.826),cross.at(-1)]
  model.collegeWalks={gate,tea,wind,muse,link}
  for(const [key,list] of Object.entries(model.collegeWalks))k.passage('College Bus Station · '+key,...list)
}
