// Both gaps through the gate arrive at the same square. The long
// staircase and the D entry on its south side have distinct landings.
import {site,lowerGrid} from './site.js'

export function eastWalks(g,low){
  const {k}=g,stair=site(k,lowerGrid,58.35),v=15.38
  const square=low.q(800.376,16.574,.154)
  const grass=g.q(734.665,15.29,.181)
  const corner=g.q(830.336,-11.329,.231)
  const arm=g.q(828.365,-20.311,.244)
  const north=g.q(829.386,6.436,.186),south=g.q(826.311,24.938,.185)
  k.passage('East Gate · identification',arm,
    g.q(824.865,-20.438,.233),g.q(821.331,-20.243,.209),g.q(818.937,-20.214,.196))
  k.passage('East Gate · behind the stop line',arm,g.q(830.156,-20.487,.178),g.q(831.698,-20.551,.166))
  k.passage('East Gate · guard side',g.q(830.052,-28.602,.234),
    g.q(827.233,-29.453,.228),g.q(824.821,-29.793,.219),g.q(821.992,-29.54,.232))
  k.passage('East Gate · flowering verge',g.q(830.052,-28.602,.234),
    g.q(830.158,-31.566,.222),g.q(830.079,-39.163,.196),g.q(826.849,-38.053,.194))
  k.passage('East Gate · sidewalk past the hedge',corner,g.q(830.305,-6.525,.222),
    g.q(830.244,1.776,.194),north)
  k.passage('East Gate · name from outside',north,
    g.q(826.664,6.621,.202),g.q(824.885,10.781,.191),g.q(824.111,15.497,.192),
    g.q(824.464,20.678,.201),south)
  for(const [side,start,z] of [['north',north,6.436],['south',south,24.938]]){
    k.passage('East Gate · '+side+' entrance',start,g.q(819.917,z,.189),g.q(814.672,z,.196),
      g.q(812.17,z,.188),g.q(802.671,z,.196),low.q(800.376,z,.198),square)
    k.passage('East Gate · '+side+' paving',g.q(802.671,z,.196),low.q(783.36,z,.157))
  }
  k.passage('East Gate · towards Li Wen Hall',square,low.q(800.275,8.683,.183),
    low.q(798.512,4.593,.169),low.q(794.481,4.482,.172),low.q(790.437,12.876,.184))
  k.passage('East Gate · standpipes',square,low.q(799.515,22.908,.174),low.q(798.359,25.649,.181))
  k.passage('East Gate · towards Teaching D',g.q(802.671,24.938,.196),
    g.q(801.588,27.77,.196),g.q(801.455,34.736,.203),low.q(799.61,38.2,.19))
  k.passage('East Gate · main flight',square,low.q(792.075,16.268,.181),
    low.q(779.008,v,.149),stair.q(778.373,v,-3.916),
    stair.q(770.833,v,-1.828),stair.q(770.209,v,-1.657),
    stair.q(768.296,v,-1.657),stair.q(762.494,v,-.053),stair.q(761.711,v,.107),
    stair.q(754.571,v,.113),stair.q(742.687,v,.112),grass)
  k.passage('East Gate · across the plateau',low.q(779.008,v,.149),
    low.q(779.197,21.103,.161),low.q(789.483,22.787,.167))
}
