"""Campus grade and vegetation corrections in metres.

The DEM includes rooftop signals. Use continuous, graded building platforms with
feathered boundaries, keeping the DEM on the surrounding natural slopes. These
are visual estimates from the university's public views, not survey elevations.
"""
import numpy as np
from gate_grade import upper_gate, gate_beds

ANGLE = -.8468
def lower(x, z):
    c, s = np.cos(ANGLE), np.sin(ANGLE)
    return (x-293.5)*c+(z-287.5)*s, (z-287.5)*c-(x-293.5)*s

def blend(field, x, z, left, right, back, front, target, feather=18):
    d = np.maximum(np.maximum(left-x, x-right), np.maximum(back-z, z-front))
    t = np.clip(1-d/feather,0,1)
    field += (target-field)*(t*t*(3-2*t))

def ribbon(field, x, z, stations, half_width=5.8, feather=8):
    """Feather one road bed continuously, even at bends and junctions."""
    line = np.asarray(stations, dtype=float)
    margin = half_width + feather
    left, top = line[:, :2].min(axis=0) - margin
    right, bottom = line[:, :2].max(axis=0) + margin
    mask = (x > left) & (x < right) & (z > top) & (z < bottom)
    u, v = x[mask], z[mask]
    d2 = np.full_like(u, np.inf)
    target = field[mask].copy()
    for (a, b, y), (c, d, h) in zip(line, line[1:]):
        dx, dz = c-a, d-b
        t = np.clip(((u-a)*dx+(v-b)*dz)/max(dx*dx+dz*dz, .001), 0, 1)
        r = (u-a-t*dx)**2 + (v-b-t*dz)**2
        closer = r < d2
        target[closer] = y + t[closer]*(h-y)
        d2 = np.minimum(d2, r)
    alpha = np.clip((margin-np.sqrt(d2))/feather, 0, 1)
    field[mask] += (target-field[mask])*alpha**2*(3-2*alpha)

def grade(height, x, z):
    u,v = lower(x,z)
    # The garden is a sequence of almost level rooms. Retain the natural
    # difference in level between the old grounds and the teaching complex.
    def bed(a,b,c,d,y,f=18):
        blend(height,u,v,a,b,c,d,y,f)
    rise=np.interp(u,[-205,-120,-51,-10,113,160,255,306,390,666,736,767,802],
                     [54.1,55.1,55.1,56.4,56.4,58.55,58.55,59.15,59.45,59.45,58.35,58.35,54.38])
    road=np.interp(u,[-210,-25,150,300,450,610,704,805],[53.9,52.15,52.5,56,57.4,57.75,56.9,55.1])
    bed(-214,822,-21,120,rise+(road-rise)*np.clip((v-56)/81,0,1),27)
    bed(-271,-165,-56,133,53.85,14)
    bed(-160,-46,10,120,55.1,13)
    # Research sits on the far side of the uphill road. Cut a matching
    # inclined platform, avoiding a cliff between the gym and the labs.
    t = -.456*(u+145)+.89*(v+37)
    bed(-179,-50,-158,-19,56.4+np.clip(-t/79,0,1)*4.6,20)
    bed(-207,-103,-40,11,54.9+np.clip((-t+14)/85,0,1)*4.2,18)
    bed(-61,-24,-76,-48,63,15)
    bed(-19,141,-30,20,rise,17)
    bed(27,123,27,86,56.4,14)
    bed(34,119,100,142,55.6,10)
    bed(29,62,91,109,55.58,8.45)
    # The covered security checkpoint, stone gate and crossing stand on
    # one flat approach, below the flower terraces of Dao Yuan.
    approach=np.interp(v,[80,111,124,141,160,173],[55.36,53.44,52.83,52.71,52.48,51.19])
    bed(-12,26,98,161,approach,12)
    bed(18,39,106,125.6,np.interp(u,[20,23,25,32,35,38],[52.88,52.88,53.02,54.82,55.55,55.6]),5)
    bed(17,55,140,153,52.56,8)
    bed(48,140,-91,-18,56.4,16)
    # Zhi Ren, Cheng Dao and Le Tian have a common level forecourt (VR
    # 26–28). Take the rise up to the hill behind the north wall.
    bed(39,109,-140,-109,60.6,18)
    bed(41,110,-119,-84,56.4+np.clip((-v-110)/12,0,1)*4.19,13)
    bed(35,142,-105,-70,56.4,8.56)
    bed(35,71,-88,-26,56.4,10.52)
    ribbon(height,u,v,[(14.2,-17.9,56.4),(16.7,-24.8,56.4),
           (38,-94.8,56.4),(41.8,-108,57.81)],6.21,7.63)
    bed(143,253,33,78,56.85,14)
    bed(135,824,-41,42,rise,15)
    bed(151,246,-94,-20,58.55,16)
    bed(112,184,-198,-117,64.35,22)
    # The access lane bends up to Shaw West behind Le Tian. A short
    # vertical cut across the brick forecourt would obscure the corner.
    ribbon(height,u,v,[(40,-95,56.4),(48,-135.1,60.91),(108.3,-133.9,62.129),
           (106.11,-111,58.431),(105.83,-99,56.4),(105.8,-93.4,56.4)],4.11,5.481)
    ribbon(height,u,v,[(76,-94,56.4),(105.8,-93.4,56.4),(143,-93.5,58.09),
           (156,-95.4,58.55)],5.88,6.169)
    bed(250,532,-118,-27,rise,14)
    bed(270,524,-112,-20,59.45,18)
    bed(534,653,-56,-9,59.45+np.clip((-v-18)/28,0,1)*2.35,12)
    bed(574,622,-105,-61,63.86+np.maximum(-v-62,0)*.119,24)
    bed(660,804,-157,-31,59.7,17)
    # Keep water edges and the reflecting pool horizontal. Outside this
    # strip, individual building platforms and the ridge control the grade.
    bed(382,666,-17,42,59.45,10)
    bed(398,524,-48,39,59.45,10)
    bed(750,824,-36,50,rise,16)
    gate=np.interp(u,[751,758,774,819],[58.35,57.72,54.24,54.24])
    bed(755,825,-6,34,gate,10)
    # The rim of Swan Lake is below the side promenade and level with
    # the canteen underneath Li Wen Hall. The outer road leads to 1F.
    bed(762,800,-178,-130,52.76,12)
    bed(775,815,-127,-33,54.036,12)
    bed(772,823,-32,-22,np.minimum(height,54.148),15)
    # The VR 3 crosswalk occupies the junction with the Longfei cycleway.
    # Retain the campus threshold and ease the raster step before the kerb
    # into the gentle rise to the crown of the divided road.
    drive=np.interp(u,[811,824,829,838,851,869],[54.174,54.199,54.244,54.449,54.967,55.111])
    # Continue around the bend in 4b. Canopy elevations on the far verge
    # otherwise lift the whole carriageway into the stadium sightline.
    bed(838.3,878.9,-55,39.96,drive+.011*np.maximum(0,v-17),18.83)
    bed(814.8,867.4,-39.6,-4.77,drive,15.4)
    bed(811,837,-6.212,32.411,54.24+.019*np.clip(u-825,0,37),13.7)
    bed(279,567,45,115,58.6,15)
    bed(608,798,47,119,58.45,15)
    bed(530,666,35,132,59.45-1.7*np.clip((v-38)/79,0,1),14)
    # College access behind the library is a bench in the hillside. The
    # eastern service road turns around the entrance stair, below the roof.
    bed(455,534,-120,-76,59.45,8)
    bed(528,548,-116,-55,59.45+np.maximum(u-533,0)*.093,10)
    bed(529,539,-75,-30,59.45+np.maximum(u-523,0)*.078,5)
    turn=np.interp(v,[38,48,88,104,121,138],[54.24,54.49,55.09,55.79,57.16,58.23])
    bed(807,822,39,135,turn,7.53)
    bed(791,808,128,138,58.09-np.maximum(u-796,0)*.069,8)
    # Secondary drives turn around the research podium and the rear of
    # the conference centre. Preserve their gradient across the old DSM.
    ribbon(height,u,v,[(-212,-76,55.12),(-185,-55,55.43),(-60,7,55.1),
           (-44,11.8,55.25),(-5.8,17,56.37)],5.5,5.77)
    ribbon(height,u,v,[(-198,-64,55.35),(-143,-166,62.54),(-129,-167,62.63),
           (-44,-126,63.12),(-42,-118,63.21),(-76,-50,59.12),(-77,-46,58.91),
           (-76,-41,58.49),(-66,-32,57.73),(-49,-26,57.17),(-31,-22,56.59),
           (14,-18,56.4)],4.49,5.79)
    ribbon(height,u,v,[(155,-94,58.52),(246,-96,58.57),(262,-115,59.25),
           (538,-112,59.71),(544,-106,59.82),(537,-66,60.04),
           (531,-17,59.45),(539,-10,59.45)],6.34,8)
    # The inclined mural is a thin retaining surface. Give its crest a
    # planted bank, keeping the DEM below each step and the painted face.
    bank = -114.94 + (u-263.11)*.01185 - v
    centre = 59.25+(u-262)*.00167 + 1.152*np.clip((u-484)/22,0,1)
    profile = centre + np.interp(bank,[3,5,9,11.8,14.2,17.2],
                                 [0,.02,1.48,3.95,6.14,7.23])
    across = np.clip((bank-3.9)/1.7,0,1)*np.clip((21-bank)/5,0,1)
    along = np.clip((u-373)/16,0,1)*np.clip((546-u)/10,0,1)
    height += (profile-height)*across*along
    ribbon(height,u,v,[(746,-144,59.71),(749,-160,59.77),(738,-166,59.77),
           (691,-165,60.43),(683,-159,60.89),(634,-90,65.68),
           (623,-86,66.51),(579,-85,66.56)],4.24,8.31)
    bed(137,185,39,84,56.85,6)
    # Protect the complete track capsule AFTER the research slope. A thin
    # feather under the stands joins the higher lane at the sports hall.
    d=np.hypot(u+219.13,np.maximum(np.abs(v-38.24)-42,0))
    # The widened end of the home straight extends outside the oval.
    # Its surveyed paving follows the stand as far as v=114.
    d=np.minimum(d, np.maximum(np.abs(u+219.13),np.abs(v-45.58)-23.61))
    t=np.clip((61.7-d)/6.22,0,1)
    height -= np.maximum(0,height-53.85)*t*t*(3-2*t)
    # The entrance stair has one low landing and a higher plinth at the
    # back. Keep the raw hillside behind the stair, outside the apron.
    bed(577,614,-63,-31,np.minimum(height,62.31),6.45)
    # Preserve a flat apron between the campus drive, the small traffic
    # island and the two guard kiosks. Feather into Longxiang Boulevard.
    bed(569,618,117,154,57.75,11.7)
    # The second flight at Teaching Complex D starts directly on the
    # eastern apron. Carry its low level back under the overhanging deck.
    bed(768,800,27,45,np.minimum(height,54.128),8.71)
    # The footway at the east end of Teaching D follows the street. Take
    # the cut back beneath the podium. Otherwise the inside of the
    # pavement and the ground-floor windows rise with the upper terrace.
    bend=np.interp(v,[33,44,71,86],[54.24,54.51,55.66,55.91])
    bed(804.15,820,31.6,88,bend,6.23)
    bed(796.06,808.3,43.06,67.1,np.minimum(height,bend),5.34)
    # Under the Shaw canopy a pair of flights meets at a landing. Make a
    # clean seat below the concrete. Leave the upper and lower landings
    # tied to their respective courts and preserve the service road.
    stairs=np.interp(-v,[96.37,99,105.7,107.73,114.72,117],
                     [58.56,58.61,60.78,61.08,63.81,64.35])
    bed(172.2,181.8,-117,-96.4,np.minimum(height,stairs),6.5)
    # A narrowing apron at the projecting corner of the D lecture hall
    # returns to the lower level just before the vehicle road.
    bed(797,798.73,73.6,77.4,np.minimum(height,57.19),3.2)
    # Two different walking levels: the coffee terrace above the
    # microscopy rooms, and the motor court beneath the oblique lecture
    # wing. The lower level continues into the south service street.
    bed(345,573,27.3,38,59.45,6.8)
    bed(340,511,102,134,54.123,31.2)
    bed(340,404,43,113,54.123,8.9)
    cut=(u>335.51)&(u<408.36)&(v>41.274)&(v<113.64)
    height[cut]=54.123
    bed(316,328,44,72,58.6,5.8)
    bed(395,504,95,116,54.123,9.4)
    bed(554,570,107,120,57.818,6.7)
    # Retain space for the below-grade garden. The mesh in quad.js bridges
    # the entire cut out to full-grade nodes on all four sides.
    court=(u>331.6)&(u<391.6)&(v>-49.5)&(v<-1.24)
    height[court]=np.minimum(height[court],54.09)
    # Lower library entry under the timber screen. The broad deck and
    # the stepped court are in library.js. Retain the lower datum here.
    lower_entry=(u>397.14)&(u<442.36)&(v>-63.49)&(v<-36.36)
    # Reserve headroom all the way from the lower vestibule to the main
    # stair. Include the complete support of the diagonal terrain triangles.
    # The independent stone slab carries the surrounding walks over the cut.
    reading=((u>390.18)&(u<474.76)&(v>-92.33)&(v<-47.13))
    height[lower_entry|reading]=np.minimum(height[lower_entry|reading],56.893)
    # On Teaching A, a smaller paved court is one flight below the main
    # entrance. Reserve clearance on the entire support of each triangle
    # touching the court. The exterior grades do not carry the gallery.
    a_well=(u>620.58)&(u<655.73)&(v>71.48)&(v<107.13)
    height[a_well]=np.minimum(height[a_well],54.49)
    # The folds of the sports centre dominate the skyline beyond the main
    # axis. Remove roof elevations from the surface under its three halls.
    stadium=np.hypot(u-1115.46,v+97.39)
    arena=np.hypot(u-1399.21,v+355.68)
    blend(height,stadium,stadium,-1,157,-1,157,53.5378,23.61)
    blend(height,arena,arena,-1,84.3,-1,84.3,51.618,29)
    bed(1082,1191,-708,-515,53.84,21)
    bed(923,1052,-376,-252,53.54,9.78)
    # On narrow wooded spurs the DEM records canopy height. Taper each
    # nose into its two road cuts without erasing the natural crest.
    saddle = 63.17 + np.maximum(0,-v-126)*.22 + .319*np.maximum(0,u+23)
    toes = np.minimum(56.59+.37*np.maximum(0,-v-22),56.6+.39*np.maximum(30-u,0))
    cap = np.minimum(saddle,np.maximum(62.89,toes))
    bed(-38,19,-126,-44,np.minimum(height,cap),14)
    # The path parallel to the west research terrace and the uphill street
    # behind Le Tian have cuttings here. Soften the abrupt ends of the cuts.
    bed(-37,22,-160,-120,np.minimum(height,63.1+np.hypot(
        np.maximum(0,u+41),np.maximum(0,-v-123))*.38),13)
    c = np.maximum(0,-v-142) + .12*np.maximum(0,45-u)
    bed(15,100,-185,-141,np.minimum(height,64.1+c*.442),19)
    # Transition behind the public terrace and around the road curving
    # from Li Wen Hall to the rear of Administration.
    y0=59.65+np.minimum(.299*np.maximum(661-u,0),
                        3.14+np.maximum(-v-58,0)*.15)
    bed(625,667,-87,-49,np.minimum(height,y0),14)
    y1=60.47+.257*np.maximum(0,679-u)+.14*np.maximum(-166-v,0)
    bed(648,691,-182,-138,np.minimum(height,y1),12)
    y2=60.29+.411*np.maximum(-v-111,0)+.176*np.maximum(0,u-539)
    bed(539,602,-144,-102,np.minimum(height,y2),24)
    # Extra campuses are kept independent of the rotated lower campus grid.
    upper_grade(height,x,z)
    middle_grade(height,x,z)
    lake_grade(height,x,z)
    upper_gate(height,x,z,local,blend,ribbon)
    # The lower staff lane curves under the east end of the forecourt.
    # Keep this cut separate from the upper row of trees on the ramp.
    blend(height,x,z,-798,-763,-263,-224,97.91,9.8)
    blend(height,x,z,-787,-757,-242,-214,97.84,8.53)
    ribbon(height,x,z,[(-747.2,-228,91.42),(-747,-219,91.39),
        (-747,-187,91.25),(-745,-180,91.22),(-741,-178,91.18),
        (-725,-179,91.12)],4.56,5.83)
    ribbon(height,x,z,[(-719,-254,94.28),(-741,-253,95.12),(-745,-247,94.91),
        (-733,-205,91.61)],4.71,5.57)
    # The west row of grid vertices is beneath the elevated concrete
    # apron. Extend the excavation past the visible mouth, so that the
    # upper slab cannot pin an adjacent triangle of the lower car ramp.
    blend(height,x,z,-758.22,-745.83,-226.51,-201.17,
          np.interp(z,[-227,-218,-209,-202],[92.22,92.18,92.01,91.66]),6.97)
    # Mingde Avenue and its two neighbouring paths are on the same bench.
    ribbon(height,x,z,[(-536,99,77.15),(-585,94,75.88),(-656,88,75.82),
            (-744,82,76.41),(-781,75,76.5),(-799,65,76.45),
            (-818,35,75.72),(-842,-6,74.59),(-860,-17,74.53),
            (-881,-13,74.65),(-909,-2,74.98)],9.87,12)
    ribbon(height,x,z,[(-540,173,72.06),(-545,135,74.79),(-551,119,75.81),
            (-584,109,75.64),(-602,107,75.22),(-627,108,74.58),(-641,113,73.97),
            (-667,129,72.56),(-690,153,69.38)],3.34,5.5)
    ribbon(height,x,z,[(-816,17,75.5),(-811,32,75.62),(-782,69,76.51),
            (-737,76,76.48),(-683,81,76.01),(-615,86,75.77),
            (-540,91,77.17)],4.29,5.9)
    # Carry the roundabout shoulder and wildlife pool upstream slope
    # just past the tangent point at each bend.
    blend(height,x,z,-662,-659,195,197,np.minimum(height,64.71),2.46)
    blend(height,x,z,-414,-411,-56,-49,np.minimum(height,80.54),3.9)
    # Smooth out a DEM step under the path from the ridge, next to the lake.
    ribbon(height,x,z,[(-1032,94,126),(-1014,114,114),
                       (-990,115,97),(-961,108,79),(-915,123,70.34)],2.97,7.07)
    # The existing retaining face below the tiled courtyard ends behind
    # the park path. Cut back a thin DEM ridge following its curved toe.
    ribbon(height,x,z,[(-674,-109.2,83.64),(-661.1,-99.8,83.68),
        (-654.3,-93.28,83.38),(-646,-85.01,82.97),(-640.6,-76.2,82.8),
        (-634.7,-66.42,82.27),(-627.6,-57.71,81.99)],4.26,4.4)
    # Both elevated carriageways begin outside the two south tunnel mouths.
    # Retain the overburden behind the portals and open the cutting in front.
    for a,b,t in [(-136.3,336.3,1.1913),(-91.71,288.07,1.1258)]:
        chain,across=local(x,z,a,b,t)
        lower_deck=66.47+(505-z)*.0183-.42
        blend(height,chain,across,-5,28,-11.72,11.72,np.minimum(height,lower_deck),5.34)
    blend(height,x,z,-946,-930,-126,-43,74.41,5)
    blend(height,x,z,-934,-875,-126,-48,72.18,6)

def local(x,z,a,b,t):
    c, s=np.cos(t),np.sin(t)
    return (x-a)*c+(z-b)*s,(z-b)*c-(x-a)*s

def upper_grade(height,x,z):
    # Three connected outdoor levels. Keep the school shuttle line almost
    # level between Diligentia and Muse, and the turn down towards Harmonia.
    a,b=local(x,z,-546,-141,-.451)
    blend(height,a,b,-128,163,-102,58,82.10,22)
    blend(height,a,b,-155,49,-117,-85,82.10,23)
    blend(height,a,b,-78,67,53,96,82.10,18)
    blend(height,x,z,-529,-389,-247,-148,82.10,16)
    blend(height,x,z,-535,-418,-75,-18,82.1,20)
    blend(height,x,z,-521,-435,18,110,77.15,13)
    blend(height,x,z,-500,-443,-323,-272,82.83,17)
    blend(height,x,z,-541,-495,-291,-241,82.9,10)
    blend(height,x,z,-515,-391,-254,-212,82.1,12)
    # Slow gradients on the roads immediately outside the raised platform.
    foot=np.interp(z,[-334,-306,-268,-200],[87.5,85.18,83.02,82.1])
    blend(height,x,z,-694,-577,-321,-217,foot,21)
    blend(height,x,z,-564,-488,-303,-282,foot,11)
    blend(height,x,z,-717,-647,-291,-260,90.1,13)
    blend(height,x,z,-707,-488,-465,-338,94.75,18)
    blend(height,x,z,-703,-580,-397,-306,94.75,14)
    blend(height,x,z,-587,-473,-444,-327,94.75,9)
    # Place the basement wall, with a flat approach to both tunnel portals.
    blend(height,x,z,-610,-541,-330,-295,85,10)
    blend(height,x,z,-592,-517,-353,-319,85.18,8)
    blend(height,x,z,-719,-667,-445,-404,97.88,17)
    blend(height,x,z,-788,-712,-392,-305,98.8,19)
    blend(height,x,z,-812,-768,-283,-234,99.2,24)
    # The court behind the smaller red-and-white buildings steps up southward.
    u,v=local(x,z,-366,-48,-.397)
    y=np.interp(v,[-65,-45,-32,-2,16,31,95],[81.1,80.8,79.2,79.2,82.2,82.2,82.2])
    blend(height,u,v,-31,41,-63,101,y,14)
    blend(height,u,v,-23,31,-54,-14,79.2,9)
    blend(height,u,v,-19,40,-19,9,79.2,9)
    blend(height,u,v,-39,43,22,97,82.2,9)
    blend(height,x,z,-423,-396,-51,-16,81.22,15)
    # Service courts, basketball and the villa on the wooded spur.
    blend(height,x,z,-694,-621,-203,-141,82.10,14)
    blend(height,x,z,-746,-686,-78,-18,101.2,17)
    blend(height,x,z,-652,-609,-2,26,81.55,14)
    blend(height,x,z,-542,-450,21,102,77.15,9)
    blend(height,x,z,-443,-399,-93,-59,82.06,11)
    # Leave space under the built entrance stair and the level blue court.
    blend(height,u,v,-42,-39,-32,-18,81.22,4)
    blend(height,u,v,-32,36,-57,21,79.20,6)
    blend(height,u,v,-35.4,-23,-34,-14,79.20,5)
    blend(height,u,v,-32,33,28,42,82.2,6)
    # Ling's lawn is one storey below the external arrival plaza.
    blend(height,a,b,-56,51,64,127,82.1,14)
    blend(height,a,b,38,60,65,120,82.1,9)
    m,n=local(x,z,-509.6,-53.22,-.69)
    blend(height,m,n,-29.2,22.6,-3.9,23.6,77.34,7.4)
    blend(height,m,n,-16,17,-10,27,77.33,4)
    # Grade outside the northern podium. The street entrance beneath
    # the courtyard is cut separately in indoor_beds after fitting roads.
    u,v=local(x,z,-590,-364,-.456)
    blend(height,u,v,-130,94,-52,21,95.94,14)
    blend(height,u,v,-105,96,12,45,94.45,11)
    blend(height,u,v,-68,94,24,78,84.91,11)
    blend(height,u,v,-48,8,-17,37,90.81,4)
    rise=np.interp(v,[12,25,44,67,84,100],[91.47,91.22,84.91,84.72,83.91,82.98])
    blend(height,u,v,-39,-13,-14,99,rise,7)
    blend(height,u,v,-46,3,0,35,90.61,5)
    blend(height,u,v,-39,-15,34,91,rise,6)
    blend(height,u,v,-9,49,-44,17,95.38,6)
    blend(height,x,z,-808,-695,-452,-201,97.91,19)
    blend(height,x,z,-711,-684,-414,-321,96.1,14)
    blend(height,x,z,-706,-654,-294,-242,92.1,13)
    blend(height,x,z,-700,-598,-231,-175,82.1,9)
    blend(height,u,v,-46,11,-12,34,90.61,6)
    blend(height,u,v,-43,-15,33,91,rise-.48,5)
    blend(height,u,v,-44,7,-10,30,90.4,6)
    # The east end of the restaurant court continues under the
    # Minerva overlook. The wide public stair is cut into its north wall.
    blend(height,u,v,-37,35,-15,29,90.42,3.78)
    blend(height,u,v,8,30,-22,-6,90.4,3.83)
    # The passage beside the campus store continues behind the dark
    # pier in VR 274r. Allow clearance behind that pier and the salon.
    blend(height,u,v,24,40.61,-11.42,6.21,np.minimum(height,90.23),4.36)
    blend(height,u,v,4.73,19.4,26.16,44.68,np.minimum(height,90.23),3.71)
    blend(height,u,v,-33,14,-7,33,90.39,3.81)

    # Faculty shuttle apron and the narrow paved slot in the hedge behind
    # the bus stop. Keep this shelf on the opposite side of the avenue.
    u,v=local(x,z,-710.319466,-294.531542,-1.243)
    blend(height,u,v,3,72,-27,-9,96.238,7)
    blend(height,u,v,11,89,-8.3,.91,96.31,2.75)

    # Retain separate shelves for the tennis courts, the parcel lockers
    # and the court behind Muse. The drive crosses between the shelves.
    blend(height,a,b,-139,-28,-103,2,82.1,8)
    blend(height,a,b,-115,-86,-11,2,82.1,6)
    # Flat-roofed villa and its grey-tile neighbour share the high spur.
    r,t=local(x,z,-716,-48,-.561)
    blend(height,r,t,-29,32,-25,29,101.20,13)
    blend(height,r,t,31,71,-7,34,100.18,16)
    blend(height,r,t,18,40,38,67,91.57,15)
    blend(height,x,z,-644,-618,-1,23,81.55,13)
    blend(height,a,b,60,104,-125,-91,82.88,6)
    blend(height,a,b,113,155,-133,-92,83.15,7)
    blend(height,x,z,-695,-644,-292,-240,92.1,11)
    blend(height,x,z,-704,-695,-294,-270,94.37,8)
    r,t=local(x,z,-475,64,.657)
    blend(height,r,t,-32,34,-30,32,77.15,10)
    blend(height,r,t,-33,9,35,79,77.15,10)
    blend(height,r,t,-21.4,3,69,90,77.15,7)

    # Above the curving road the inner grassy wedge slopes up from
    # the crossing to the courts (aerial 181, street panorama 194).
    road=np.interp(z,[-264,-248,-219,-197,-176,-157],[94.72,93.85,92.44,90.96,89.22,87.31])
    shoulder=np.interp(x,[-731,-717,-698,-675,-636],[0,.05,1.13,2.21,2.98])
    turn = np.clip((z+265)/36,0,1)
    blend(height,x,z,-754,-698,-258,-181,road-turn*shoulder,10.7)
    blend(height,x,z,-712,-640,-244,-207,np.minimum(
        height,83.92+np.clip((-z-199)*.186,0,8.18)+np.clip((-x-685)*.142,0,4.7)),7.89)
    blend(height,x,z,-693,-647,-283,-248,92.1,9.65)
    # The hairpin service drive leads into the staff car park.
    ribbon(height,x,z,[(-736,-178,89.81),(-743,-178,89.92),
        (-747,-184,90.01),(-747,-218,90.46)],5.12,8.22)
    # Between Ming Yuan and the villa the ground drops towards the public walk.
    toe = 82.53+.315*np.maximum(0,z+133-.51*(x+685))
    blend(height,x,z,-704,-677,-121,-90,np.minimum(height,toe),12.34)
    # Panorama 195. The tiled path climbs away from the road to a
    # garden pavilion. The footpath at the toe is almost level.
    blend(height,x,z,-655,-630,-67,-30,np.minimum(height,
        82.2+.33*np.maximum(0,-x-627-.35*(z+42))),10.16)
    # The service road has a steady climb to the residential walk, not
    # a cliff at the edge of the DEM's building pad.
    ribbon(height,x,z,[(-684.109,-382.042,96.3),(-714.309,-293.622,96.32),
                       (-723.82,-252.478,94.28),(-733,-217,92.36),(-733,-205,91.61),
                       (-726,-179,91.12),(-719,-160,89.51),(-706,-142,86.56),
                       (-690,-129,82.1),(-658,-108,82.1)],7.14,9.2)
    ribbon(height,x,z,[(-720,-254,94.28),(-742,-253,95.12),(-745,-250,95.11),
                       (-745,-246,94.82),(-733,-205,91.61)],4.6,6.1)
    ribbon(height,x,z,[(-726,-179,91.12),(-700,-191.2,88.61),(-678,-201,84.48),
                       (-623,-227,82.1),(-606,-235,82.16),(-596,-241,82.28),
                       (-570,-266,82.93),(-535,-296,79.51),(-523,-307,77.98),
                       (-498,-323,74.94),(-475,-339,72.84)],6.22,7.1)
    blend(height,a,b,57,111,-95,-69,82.1 + .79*np.clip((-b-78)/15,0,1),4)
    blend(height,a,b,56,106,-98,-94,82.88,3)
    blend(height,x,z,-692,-646,-286,-245,92.1,6.8)
    blend(height,r,t,-31,34,-30,30,77.15,7)
    # Give the painted court at the bend a level playing surface. The
    # uphill lane is beyond this cut, with a low concrete retaining curb.
    blend(height,a,b,-121,-99,-100.1,-51,82.1,6.3)
    blend(height,a,b,-117.6,-93,-84.22,-40.5,82.1,6)
    blend(height,x,z,-695,-685,-316,-305,np.minimum(height,96.27),4.9)
    # The footpath traces the hillside below the grey-tiled courtyard.
    # Keep the change of level within the planted strip behind the path.
    ribbon(height,x,z,[(-713,-139,82.1),(-694,-123,82.1),
                       (-666,-105,82.5),(-648,-89,82.48),(-635,-71,82.16),
                       (-617,-47,81.74)],5.97,8.77)
    ribbon(height,x,z,[(-690,-129,82.31),(-658,-108,82.12),(-646,-100,82.12),
                       (-639,-92,82.12),(-633,-83.5,82.12),(-617,-55.6,81.83),
                       (-605,-38,81.51),(-583,-13,80.7)],6.83,4.7)
    # At the entrance to the spur the park path and the vehicle lane
    # cross. Grade only the service spur from here to its terminal yard.
    ribbon(height,x,z,[(-693.94,-123.4,82.36),(-704.73,-107.54,85.31),
                       (-717.9,-85.42,89.68),(-726.96,-69.2,92.95),
                       (-724.55,-64.51,93.53)],11.61,4.97)
    # VR 265–267: two staggered courts below a deep grassy embankment.
    # Use the bend, the path and the fence bottoms as three separate
    # controls. The court is about 25 m inside the kerb, not beside it.
    side=np.clip((-a-119.4)/22.6,0,1)
    end=np.clip((-b-98)/8.4,0,1)
    slope=82.1+np.maximum(side*np.clip((-b-38)*.134,0,9.01),
                         end*np.clip((-a-81)*.178,0,8.82))
    blend(height,a,b,-155.2,-97,-108.4,-59.1,slope,8.57)
    ribbon(height,a,b,[(-147,-109,90.79),(-148,-96,89.89),
        (-147,-71,87.09),(-142,-54,84.68),(-134,-44,83.23)],7.03,6.7)
    ribbon(height,a,b,[(-145.4,-112.6,91.12),(-117,-112,88.6),
        (-109,-111.94,87.63),(-92,-111.7,84.49),(-77,-111.6,82.37)],7.34,5.73)
    blend(height,a,b,-121.65,-88,-101.29,-47.2,82.1,2.11)
    blend(height,a,b,-94,-56,-103.8,-66.7,82.1,3.75)
    # Continue the Upper Road shoulder around the crown of the bank.
    # Keep the retaining slope in the grass, away from the kerb.
    lane = np.interp(a,[-108,-100.7,-94,-89,-84,-79],[87.46,85.81,84.58,83.91,83.06,82.53])
    blend(height,a,b,-102,-83,-112.18,-102.31,lane,2.71)
    # Avoid a crossfall step where the drive clears the exercise courts.
    ribbon(height,x,z,[(-708,-126,82.27),(-693,-123.22,82.29),
                       (-684,-119.2,82.23)],4.18,4.29)
    # Bend connecting Ling to the rotary, with the hillside behind the road.
    ribbon(height,x,z,[(-501,32,77.15),(-486,18,77.52),(-474,7,78.58),
            (-453,-10,80.79),(-444,-16,81.58),(-426,-29,82.1)],5.5,7.32)
    ribbon(height,x,z,[(-424,-29,82.1),(-401,-15,82.11),
            (-399,1,82.19),(-395,36,82.85)],6.1,9.19)

def middle_grade(height,x,z):
    # The central arcade links all seven halls on a common pedestrian datum.
    y=56.36
    blend(height,x,z,-424,-105,390,537,y,19)
    blend(height,x,z,-366,-182,375,433,y,18)
    blend(height,x,z,-312,-217,350,428,y,12)
    blend(height,x,z,-283,-86,475,602,y,15)
    blend(height,x,z,-256,-154,589,654,y,15)
    blend(height,x,z,-223,-167,605,661,y,10)
    blend(height,x,z,-434,-367,398,523,y,11)
    blend(height,x,z,-403,-285,563,677,55.08,14)
    blend(height,x,z,-399,-355,678,712,55.08,13)
    blend(height,x,z,-354,-301,636,690,55.08,9)
    # Keep the through road outside the gate level with the pavement.
    ribbon(height,x,z,[(-305,328,61.93),(-285,323,61.43),(-242,335,59.82),
        (-225,346,59.45),(-198,382,57.16),(-184,395,56.5),(-172,399,56.36),
        (-97,398,57.41),(-83,397,57.6),(-55,391,58.24),(-21,375,59.21)],7.68,10.1)
    ribbon(height,x,z,[(-529,129,77.15),(-522,168,73.45),
        (-517,191,71.63),(-512,216,69.44),(-503,253,66.42),
        (-492.5,297.9,62.51),(-485,318,60.76),(-461,352,58.76),(-429,370.3,57.33),
        (-409,374.7,56.85),(-388.6,375.4,56.81),(-370.4,372.8,57.75),
        (-353,367,58.8),(-336,356,59.84),(-315,337,61.72),(-305,328,61.93)],7.1,10.7)
    blend(height,x,z,-362,-324,377,414,y,5.1)
    blend(height,x,z,-214,-155,395,455,y,7)
    blend(height,x,z,-232,-115,434,492,y,9)
    # Shallow pool east of the lawn.
    blend(height,x,z,-198,-149,449,493,56.25,3)

def planting(t):
    """Reserve pedestrian clearways, courts and lawns for designed planting."""
    x,z=t[:,:2].T
    u,v=lower(x,z)
    skip = ((u>-18)&(u<810)&(v>-26)&(v<39))
    skip |= ((u>14)&(u<135)&(v>-134)&(v<142))
    skip |= ((u>105)&(u<195)&(v>-202)&(v<-110))
    skip |= ((u>144)&(u<252)&(v>-99)&(v<86))
    skip |= ((u>262)&(u<538)&(v>-111)&(v<31))
    skip |= ((u>748)&(u<831)&(v>-186)&(v<62))
    skip |= ((u>565)&(u<625)&(v>109)&(v<165))
    skip |= ((u>535)&(u<806)&(v>-132)&(v<125))
    skip |= ((u>289)&(u<565)&(v>21)&(v<125))
    # Gap beyond the open research court, visible under the four bridges.
    skip |= ((u>272)&(u<300)&(v>103)&(v<153))
    skip |= ((u>-162)&(u<39)&(v>14)&(v<128))
    skip |= ((u>-183)&(u<36)&(v>-136)&(v<24))
    a,b=local(x,z,-546,-141,-.451)
    skip |= ((a>-99)&(a<173)&(b>-118)&(b<65))
    skip |= ((x>-561)&(x<-391)&(z>-127)&(z<5))
    skip |= ((x>-493)&(x<-355)&(z>-179)&(z<-77))
    a,b=local(x,z,-366,-48,-.397)
    skip |= ((a>-55)&(a<37)&(b>-65)&(b<93))
    skip |= ((x>-694)&(x<-451)&(z>-445)&(z<-278))
    a,b=local(x,z,-546,-141,-.451)
    skip |= ((a>-142)&(a<-30)&(b>-109)&(b<1))
    m,n=local(x,z,-716,-48,-.561)
    skip |= ((m>-29)&(m<72)&(n>-24)&(n<37))
    skip |= ((m>-9)&(m<49)&(n>36)&(n<66))
    skip |= ((a>56)&(a<155)&(b>-132)&(b<-76))
    skip |= ((x>-750)&(x<-645)&(z>-300)&(z<-240))
    # Keep clear the planted meadow, the paved side streets, and the
    # grade around the side entrance to the staff apartments.
    skip |= ((x>-752)&(x<-629)&(z>-254)&(z<-168))
    skip |= ((x>-795)&(x<-747)&(z>-267)&(z<-210))
    skip |= ((x>-765)&(x<-735)&(z>-213)&(z<-195))
    skip |= ((x>-657)&(x<-584)&(z>-60)&(z<29))
    skip |= ((x>-727)&(x<-606)&(z>-175)&(z<-41))
    a,b=local(x,z,-475,64,.657)
    skip |= ((a>-33)&(a<34)&(b>-34)&(b<34))
    skip |= ((a>-32)&(a<9)&(b>30)&(b<78))
    # The precinct planting under the concert hall and arcade is designed
    # explicitly. Let the DEM forest fill in beyond the boundary.
    skip |= ((x>-433)&(x<-111)&(z>388)&(z<527))
    skip |= ((x>-328)&(x<-201)&(z>347)&(z<404))
    skip |= ((x>-281)&(x<-80)&(z>501)&(z<600))
    skip |= ((x>-259)&(x<-175)&(z>580)&(z<658))
    skip |= ((x>-408)&(x<-277)&(z>558)&(z<690))
    skip |= ((x>-415)&(x<-334)&(z>674)&(z<715))
    # Reservoir apron, paths, plantings and both active building sites.
    shore = north_edge(x)
    skip |= ((x>-1019)&(x<-557)&(z>shore-25)&(z<shore+6))
    skip |= ((x>-612)&(x<-525)&(z>228)&(z<311))
    skip |= ((x>-926)&(x<-732)&(z>213)&(z<shore+8))
    skip |= ((x>-620)&(x<-542)&(z>269)&(z<458))
    skip |= ((x>-547)&(x<-448)&(z>388)&(z<442))
    skip |= construction_mask(x,z)
    return t[~skip]

def north_edge(x):
    return np.interp(x, [-1026,-1000,-929,-888,-855,-780,-743,-723,-596,-580,-543],
                     [419,416.8,374.3,341.2,320.4,277.1,261.4,255.1,267.5,272.1,276.1])

def south_edge(x):
    return np.interp(x, [-938,-920,-881,-865,-855,-842,-817,-802,-783,-763,
                     -752,-733,-723,-710,-692,-665,-643,-626,-616],
                     [518,479,478,471,459,447,440,446,464,472,465,431,420,417,422,448,463,465,455])

def construction_mask(x,z):
    north = np.interp(x,[-1000,-947,-895,-831,-766,-689,-601],[331,285,257,220,206,214,156])
    south = np.interp(x,[-943,-862,-790,-741,-714,-676,-582,-522,-423],
                      [551,506,498,481,451,482,499,490,552])
    return (((x>-1026)&(x<-924)&(z>176)&(z<348-.36*(x+1026))) |
            ((x>-985)&(x<-907)&(z>146)&(z<278)) |
            ((x>-594)&(x<-442)&(z>644)&(z<777)) |
            ((x>-1007)&(x<-598)&(z>48)&(z<north)) |
            ((x>-935)&(x<-448)&(z>south)&(z<681)) |
            ((x>-527)&(x<-460)&(z>418)&(z<564)))

def lake_grade(height,x,z):
    # Reconstruction of the visible shore terraces. The artificial
    # impoundment must be level, even where the raw DEM spans two banks.
    north=north_edge(x)-z
    south=z-south_edge(x)
    # Sloping construction pads from the ridges down to the walking trails.
    blend(height,x,z,-974,-831,65,232,70.34,22)
    blend(height,x,z,-1023,-947,196,318,70.34,27)
    blend(height,x,z,-998,-915,195,277,70.34,18)
    blend(height,x,z,-975,-777,94,212,70.34,22)
    blend(height,x,z,-970,-892,179,257,69.19,18)
    blend(height,x,z,-798,-642,96,191,68.21,19)
    blend(height,x,z,-798,-682,189,213,66.18,9)
    blend(height,x,z,-940,-818,511,612,68.96,17)
    blend(height,x,z,-832,-553,514,658,71.5,23)
    blend(height,x,z,-748,-637,463,525,66.36,12)
    blend(height,x,z,-721,-546,497,527,67.1,13)
    blend(height,x,z,-541,-470,452,589,62.09,18)
    # Cut inner wildlife pool. Leave the bridge abutments higher.
    blend(height,x,north,-1027,-572,-4,17,63.46+np.clip((north-1)/7,0,1)*1.4,12)
    blend(height,x,north,-902,-751,12,45,64.74,11)
    blend(height,x,z,-810,-722,212,248,64.64,8)
    blend(height,x,z,-703,-645,200,237,64.66,14)
    pool=np.interp(x,[-895,-868,-832,-800,-780,-757,-739],[308,286,264,246,230,229,234])
    blend(height,x,z-pool,-883,-754,-5,6,63.6,6)
    blend(height,x,north,-1003,-576,-3,7,63.25+np.clip(north/6.5,0,1)*1.53,6)
    blend(height,x,south,-926,-612,-4,21,63.31+np.clip((south-1)/7,0,1)*1.52,12)
    # The embankment rises inland. A constant crest connects the spillway
    # and the access steps. Beyond the fence lies a second, grassed slope.
    edge=np.interp(z,[270,279.6,285.2,330.3,341.9,353.5,369.6,385.4,400.2,414.9,434.3,454.3,469],
                    [-584,-578.8,-580.4,-604,-608.9,-613.1,-616.9,-618.8,-619.6,-619.1,-617.3,-615.6,-609.3])
    q=x-edge
    y=np.interp(q,[0,3.1,15,19,23,27,49,63,94],[63.1,63.8,68.56,69.71,69.81,69.3,59.71,58.08,56.46])
    blend(height,q,z,-4,66,279,457,y,16)
    blend(height,x,z,-584,-550,242,273,64.81,15)
    blend(height,x,z,-551,-525,229,280,69.47,12)
    blend(height,x,z,-540,-473,385,416,56.37,14)
    ribbon(height,x,z,[(-596,394.45,69.85),(-571,396.8,59.52),(-534,401.4,56.43),
                       (-508,396.9,56.32),(-491,407.7,56.36),(-468,420,56.36),
                       (-429,419.4,56.36)],3.71,6.02)
    ribbon(height,x,z,[(-539,181,72.12),(-535,214,70.61),(-529,247,69.91),
                       (-537,265,69.93),(-553,277,69.93),(-563,286,69.97),
                       (-580,315,69.97)],4.15,5.22)
    ribbon(height,x,z,[(-597,455,69.95),(-596,474,68.68),(-592,483,68.14),
                       (-581,492,67.39)],3.53,7.1)
    ribbon(height,x,z,[(-715,434.1,64.9),(-693,445,64.9),(-668,470,65.43),
                       (-648,475,66.01),(-620,485.4,67.41),(-592,483,68.14)],3.81,7.3)
    # The terrain beneath the sloped concrete face is slightly inset.
    tail=(q<14.5)&(q>-5)&(z>278)&(z<459)
    height[tail]=np.minimum(height[tail],63.04+np.maximum(0,q[tail])*.315)

    # Recess the granite stair, including an extra grid cell at its foot.
    u,v=local(x,z,-571.6,260.9,-.08)
    blend(height,u,v,-5,28,-5.9,6.6,np.interp(u,[0,11.24,24.48,28],[64.64,64.56,69.31,69.76]),6.8)
    blend(height,u,v,-12,12,-10.62,10.82,64.77,3)
    # Channels are narrower than the coarse DEM. Keep the water visible
    # under the reeds and beneath the path bridge between the two gardens.
    blend(height,x,z-pool,-888,-747,-6.93,6.88,63.17,6)
    pond=np.interp(x,[-697,-687,-674,-663,-653,-644],[243,230,222,213,203,201])
    blend(height,x,z-pond,-686,-652,-5.41,6.34,63.37,5)
    blend(height,x,north,-903,-761,1.25,11,63.5+np.clip((north-.4)/6.5,0,1)*1.24,3)
    blend(height,x,z,-590,-577,274,279,63.31,4.13)
    blend(height,x,z,-600,-580,271,273,63.34,4.51)
    # Keep the wooden walk and dam toe clear of the sloping green apron.
    blend(height,q,z,-3,13,282,451,63.08+np.clip((q-1)/13,0,1)*4.73,5)
    blend(height,x,z,-666,-644,253,257,64.74,5)
    # The southernmost boardwalk extends beyond the nominal design pad.
    # Cut the bank below the piles. The marshes retain sloping reed margins.
    blend(height,x,z,-952,-906,490,533,np.minimum(height,63.31),12)
    # Three short banks cross the triangles between control points.
    # Recess only the water side, leaving both approach paths anchored.
    blend(height,x,z,-744,-734,439,444,np.minimum(height,63.58),3.3)
    blend(height,x,z,-665,-659,258,264,np.minimum(height,63.54),3.79)
    blend(height,x,z,-691,-688,428,432,np.minimum(height,63.83),4.85)
    blend(height,x,z,-1037,-1018,401,428,np.minimum(height,63.55),7.1)
    blend(height,x,z,-697,-687,232,243,np.minimum(height,63.52),5)
    blend(height,x,z,-898,-880,299,314,np.minimum(height,63.5),5)
    blend(height,x,z,-750,-729,225,237,np.minimum(height,63.55),5)
    blend(height,x,z,-680,-663,254,266,np.minimum(height,63.65),4)
    blend(height,x,z,-751,-739,450,459,np.minimum(height,63.5),5)
    # Inset the slope behind the stepped granite apron.
    stair=64.59+np.maximum(0,u-15.24)*.339
    blend(height,u,v,9,27,-9.43,9.43,np.minimum(height,stair),4.9)
    # Backfill may abut the medical work site but must stay behind the
    # visible faces of its retaining slab.
    for left,right,back,front in [(-919,-783,531,626),(-860,-766,490,543),
            (-799,-738,486,548),(-774,-516,536,693),(-614,-448,642,807)]:
        blend(height,x,z,left,right,back,front,np.minimum(height,71.3),9.5)

def contour_trails(height, x, z, trails):
    """Ease only steep DEM breaks next to the mapped mountain stairways.

    A 30 m source cell can span a road cutting and the hillside above it.
    Project neighbouring samples towards a maximum grade, with a small
    shoulder each side. Flat building platforms stay at their own datum.
    """
    region = np.zeros_like(height,dtype=bool)
    for p,pts in trails:
        if p.get("osmId") not in {330013777,330013778,330013794,330013769,1202271526,
                                  1422038167,1422038168,1422038169,1493918682,
                                  1493918683,1493918684}:
            continue
        for (a,b),(c,d) in zip(pts,pts[1:]):
            xs = np.searchsorted(x[0], [min(a,c)-13,max(a,c)+13])
            zs = np.searchsorted(z[:,0], [min(b,d)-13,max(b,d)+13])
            section = np.s_[zs[0]:zs[1],xs[0]:xs[1]]
            u,v = x[section]-a,z[section]-b
            dx,dz = c-a,d-b
            t = np.clip((u*dx+v*dz)/max(.01,dx*dx+dz*dz),0,1)
            region[section] |= (u-t*dx)**2+(v-t*dz)**2 < 12**2
    ii,jj = np.where(region)
    anchors = height<59.2
    edges=[]
    for i,j in ((1,0),(0,1),(1,1),(1,-1)):
        A=(ii,jj)
        B=(ii+i,jj+j)
        dy=np.hypot(x[B]-x[A],z[B]-z[A])*.576
        edges.append((A,B,dy))
    for _ in range(26):
        for a,b,dy in edges:
            diff=height[b]-height[a]
            move=(diff-np.clip(diff,-dy,dy))*.44
            height[a]+=move*(~anchors[a])
            height[b]-=move*(~anchors[b])
    # Greenway paving stands above grade. Keep the top of its supporting
    # bank just below the waterline where the trail meets the footbridge.
    blend(height,x,z,-1066,-1057,440,447,63.815,4.1)

def le_tian_grade(height,x,z):
    """Separate the deep entrance, stair and elevator from the rear hillside."""
    a,b=local(*lower(x,z),48.55,-103.58,.06517)
    # The uphill lane still reaches the next storey on the north side.
    # End the cut under the block and keep the flanking streets continuous.
    blend(height,a,b,-1.8,30.4,-16.1,6.217,np.minimum(height,56.4),9.36)
    blend(height,a,b,-3.42,55.72,-7.61,13.26,np.minimum(height,56.4),10.248)

def indoor_beds(height,x,z):
    """Cut the ground below stacked walking surfaces after fitting roads.

    The plate in front of the upper residences is separate from the ground.
    Keep the earth below the B3 vestibule and the LG dining room, even on
    triangles whose centroids fall just outside the exterior wall.
    """
    le_tian_grade(height,x,z)
    gate_beds(height,x,z,local,blend)
    u,v=local(x,z,-590,-364,-.456)
    # VR 274r looks through a second door pair into 275b. The service
    # passage and the east glazing need clearance after the road fit.
    blend(height,u,v,26.1,63.2,-14.7,7.6,np.minimum(height,90.18),4.73)
    blend(height,u,v,36,56.77,1.965,29.45,np.minimum(height,90.19),4.57)
    # South portal and approach. The final ten metres meet the road.
    bed=np.interp(v,[30,44,63,78,90,96],[83.98,83.98,83.58,83.05,82.79,83.04])
    blend(height,u,v,-36,-19,26,70,np.minimum(height,bed),5.1)
    blend(height,u,v,-43,-10.3,41,85,np.minimum(height,bed),4.2)
    blend(height,u,v,-50,-8,74,90,np.minimum(height,bed),4.1)
    # The pedestrian portal is hard against the grand stair. The drive
    # through the west tunnel has its own slack slope under the colonnade.
    plaza=np.interp(v,[32,50,61,73,84,95],[83.42,83.43,83.32,83.11,82.92,82.95])
    blend(height,u,v,-24,-3.8,28,63,np.minimum(height,plaza),4.6)
    blend(height,u,v,-26,-4.8,50,79,np.minimum(height,plaza),4.66)
    blend(height,u,v,-9,5.4,58,74,np.minimum(height,83.67),4.7)
    garage=np.interp(v,[32,50,66,90,97],[83.39,83.36,83.24,82.78,82.86])
    blend(height,u,v,-52.9,-31.72,29.3,77,np.minimum(height,garage),4.98)
    blend(height,u,v,-61.4,-32.2,77,94,np.minimum(height,garage),3.13)
    # VR 194. The upper road has a short, almost level landing across
    # the fan of zebra stripes. Do not carry the grade of either descent
    # across the painted circle or the parking display supports.
    bx, bz = x+725.836, z+179.221
    turn=91.096-.013*bz-.011*bx-.029*np.maximum(0,bx-4.5)
    blend(height,bx,bz,-14.36,7.34,-10.74,8.94,turn,12.78)
    # The top of the Duan forecourt sits on the same slab as the
    # pedestrian entrance in VR 191. Ease the road up to the paving at
    # the bus stop so lifting the deck never leaves a kerb at the door.
    sx,sz=local(x,z,-710.319466,-294.531542,-1.243)
    blend(height,sx,sz,-10.6,89.4,-14.8,10.7,97.307,18.3)
    # Continue that shoulder past the bend to the entrance under the
    # folding balconies of Staff Residence 5. Stay clear of the east well.
    sx,sz=local(x,z,-601.59,-422.52,-.029)
    blend(height,sx,sz,-31.638,17.347,1.72,14.86,97.289,13.8)
    # B1 canteen sits below the terrace on the Duan side.
    blend(height,u,v,-70,-33,6,35,np.minimum(height,90.29),4.4)
    # CB level of the Minerva north residence and the theatre light well.
    # Allow for the last half-cell at the retaining walls.
    blend(height,u,v,59.916,88.49,-45.1,-19.5,np.minimum(height,90.21),5.1)
    # A single continuous volume spans the two counters under Diligentia B.
    u,v=local(x,z,-485.8,-184.34,1.13)
    blend(height,u,v,-12.2,36.7,-89.6,-55,np.minimum(height,76.95),4.6)
    # Match the paving behind the C-block passage. Keep the fence
    # and the western tennis terrace at their independent height.
    blend(height,u,v,-76.9,-42,-86.3,-33,np.minimum(height,82.064),4.87)
    # Between the garden bridge and the B gable the bleachers lead
    # down to the grey-paved event square. The back doors of LG face
    # the tree-lined access lane at this height. Keep 1F on a deck.
    blend(height,u,v,-50.7,-10.6,-96.9,-47.2,np.minimum(height,77.24),6.1)
    blend(height,u,v,-22.6,37.2,-97.3,-78.9,np.minimum(height,77.29),6.1)
    # Ease the turn at the end of the service lane (OSM 1204078506).
    # Its centreline bends east under A. Refit across both verges as
    # well so the outside wheels don't ride up the face of the bank.
    bend = np.hypot(np.maximum(0,u-39.),np.maximum(0,v+85.))
    ramp = 78.021+np.clip((bend-1)*.154,0,4.052)
    blend(height,u,v,33.2,52.4,-94.3,-64.9,ramp,5.7)
    # Allow for terrain interpolation under the slab at the west
    # edge of the bend. The lane pavement continues into the curve.
    blend(height,u,v,29.0,36.3,-94.3,-77.6,np.minimum(height,77.73),3.57)
    # Stair opening beside the pizzeria, towards the arch.
    blend(height,u,v,-7.6,5.7,-65.9,-44.51,np.minimum(height,77.3),4.51)
    # Haroma opens onto the lower Harmonia court. The C terrace and its
    # approach are structural slabs above the dining room, not bare ground.
    u,v=local(x,z,-366,-48,-.397)
    # Projected across 181 and 185, the painted court is south of the
    # canopy at A. Its far end lies short of the terrace by the red doors.
    blend(height,u,v,-39.71,35.47,43.11,107.6,82.2,5.3)
    blend(height,u,v,-22.31,34.72,-48.64,39.21,79.2,4.82)
    blend(height,u,v,-34.32,-12.17,-14.211,35.221,79.2,4.336)
    blend(height,u,v,-31.83,14.259,31.466,59.963,np.minimum(height,79.145),5.18)
    # Keep the dining room of Teaching A level with its umbrella court.
    # The restaurant's upper door and the last few metres up to the road
    # remain on a separate, higher landing.
    u,v=local(x,z,293.5,287.5,-.8468)
    # Below the boardwalk and the drainage channel at the School of
    # Music. Extend the cut to the support of each incident triangle.
    # The lawn slab spans the single strip of grid cells at the perimeter.
    trough = (x>-400)&(x<-334)&(z>410)&(z<451)
    height[trough]=52.091
    # A level landing across both leaves of the lower Lee Yin Yee door.
    # The service path falls away from its drain towards the lower road.
    blend(height,u,v,322.85,333.24,104.6,114.65,55.475,5.37)
    # Fit the terrace after the road pass. The western path runs downhill
    # from the level pond to the drive, which skirts the brow of this hill.
    a,b=local(u,v,-41.47,-59.24,.1147)
    blend(height,a,b,-14.64,15.8,-29.62,-2.77,63.,3.32)
    blend(height,u,v,627.27,650.198,95.14,112.433,np.minimum(height,54.146),2.739)
    # The two rows of shops sit under the covered walks, on opposite
    # sides of the student quadrangle. Keep terrain out of their back
    # rooms too, including support vertices of oblique grid triangles.
    blend(height,u,v,316.446,387.73,-53.53,6.424,np.minimum(height,54.026),1.132)
    # The shopping arcade continues below the lawn and daylight strip
    # to the west side of Teaching D and the lower service courtyard.
    blend(height,u,v,332.821,391.872,-6.714,26.122,np.minimum(height,53.967),1.558)
    blend(height,u,v,330.458,389.077,14.908,42.264,np.minimum(height,53.967),1.314)
    blend(height,u,v,332.391,380.98,29.84,49.087,np.minimum(height,53.967),1.558)
    blend(height,u,v,358.31,375.01,40.18,52.46,np.minimum(height,53.967),1.196)
    # Lower arcade (156). Also clear the interpolation support outside
    # the back wall of the print shop, under the continuous Teaching D deck.
    blend(height,u,v,375.231,394.833,15.783,44.677,np.minimum(height,53.967),1.148)
    # A lower path descends beside the tree-lined upper promenade from
    # Shaw. Its final bays are sheltered by the student colonnade.
    lower_walk = np.interp(u,[241.08,251,326.57],[58.45,57.734,53.987])
    blend(height,u,v,245.05,335.68,-20.78,-4.832,np.minimum(height,lower_walk),1.738)
    blend(height,u,v,256.06,325.881,-25.058,-15.314,np.minimum(height,lower_walk),1.30)
    # On the approach to the Shaw centre (panorama 9), the bridge
    # crosses the lower service yard. The two flanking walks and the
    # transverse pavement in front of the lobby are built as slabs.
    # Keep the crest back from the pedestrian entrance to Administration.
    pocket = np.interp(v,[-52.5,-41,-32,-22,-18,-10],
                       [59.51,55.18,55.181,55.601,56.415,58.716])
    blend(height,u,v,689.04,732.29,-45.319,-18.068,
          np.minimum(height,pocket),5.237)
    ribbon(height,u,v,[(701,-20.911,55.651),(717.081,-20.781,55.719),
           (726.136,-20.994,56.003),(739.522,-20.516,58.328),
           (745.88,-20.745,58.118)],5.918,3.328)
    # Li Wen Hall spans the 1F canteen and a lower water's-edge terrace.
    # The 2F processional walk and the high front stair are structural.
    blend(height,u,v,749.38,804.34,-125.31,-39.436,np.minimum(height,53.39),4.325)
    blend(height,u,v,745.34,754.59,-76.37,-42.62,np.minimum(height,52.94),2.04)
    blend(height,u,v,752.09,798.55,-169.73,-124.14,np.minimum(height,52.233),6.344)
    blend(height,u,v,802.71,817.54,-143.31,-30.31,54.02,6.6)
    # Start the descent back on the shared east-bound lane so that the
    # lower terrace does not force a sudden dip at the base of the stairs.
    access=np.interp(u,[730.51,735.11,754.01,768.63,777.44],
                       [59.31,58.865,56.068,54.158,54.074])
    blend(height,u,v,733.74,778.51,-27.81,-14.83,access,11.348)
    blend(height,u,v,765.03,808.14,-37.75,-26.493,54.021,3.914)
    # The service drive enters below the promenade (Phase II, lakeside
    # elevation). The colonnade, high path and ramped return are slabs,
    # not changes of grade in the ground mesh. Leave room for the stair.
    cut = np.interp(v,[-175,-165,-155,-146,-126,-91],
                    [55.34,54.88,54.41,54.02,54.02,54.03])
    blend(height,u,v,735.42,755.26,-167.83,-104.74,np.minimum(height,cut),7.77)
    blend(height,u,v,751.763,771.37,-172.78,-127.016,np.minimum(height,52.416),3.19)
    ribbon(height,u,v,[(745.61,-110,54.219),(745.61,-149,54.227),
           (745.922,-155,54.416),(744.71,-160.57,54.63),
           (738.087,-165.63,54.89),(728.14,-165.56,55.643),
           (705.691,-165.4,58.205),(690.6,-165.2,59.328),
           (681.696,-159.081,60.083)],8.03,5.54)
    # VR 70040612. The ramp outside the glazed rear doors falls towards
    # the lake. West of its landing the road forks around a planted island.
    # Keep the arched turn and gate on one bench and start the incline
    # beyond it, without raising the lake drive under the promenade.
    turn = np.interp(u,[647,657,664,668,675,682.6,691.2,704],
                     [64.04,62.38,60.47,60.015,59.953,59.947,59.389,58.29])
    rise = np.maximum(v+149,0)*np.clip((676.73-u)*.009,0,.12)
    blend(height,u,v,665.3,687.22,-168.47,-143.55,turn+rise,7.79)
    ribbon(height,u,v,[(679,-152,59.958),(678,-136,60.03),
           (677,-120.642,60.114),(679,-106,59.77)],5.11,5.96)
    # The white retaining wall separates the lower service yard and the
    # climbing branch. Do not let a single ridge vertex split the fork.
    ribbon(height,u,v,[(677,-162,59.953),(669,-161,59.977),
           (664.06,-157.71,60.048),(661.17,-150.8,60.321),
           (658.73,-143.482,60.991),(656.697,-127.61,62.724),
           (650.39,-113.39,64.012),(634.44,-90.13,65.683)],6.78,6.83)
    # Ease the uphill edge along the back fence, avoiding a step between
    # two consecutive masonry posts at the boom gate.
    ribbon(height,u,v,[(673.3,-166,59.971),(666.1,-164.3,59.992),
           (660.23,-160.436,60.137),(655.87,-153.2,60.404),
           (654,-147.54,60.714),(654.4,-139.16,61.41)],4.111,7.817)
    ribbon(height,u,v,[(675.851,-156,59.953),(675.146,-146,60.014),
           (675.321,-131,60.07),(675.824,-119.72,60.123)],4.506,4.93)
    # Carry the lowering of the back road through the Dayun Greenway
    # junction. Rising by the full height in one DEM triangle would turn
    # the fork into a cliff. Meet the old trail again beyond the trees.
    crest = -165.47-v
    offset = u-720.237-.493*crest
    along = np.clip((crest+2.21)/5.64,0,1)*np.clip((54.13-crest)/8.42,0,1)
    across = np.clip((14.71-np.abs(offset))/7.34,0,1)
    hill = 56.49+.13*crest-.084*offset
    height += (hill-height)*across*along
    # Behind the metal fence the ground falls to a second, smaller
    # pond. Keep the grass just below the kerb and preserve the drive.
    bank=np.interp(u,[641,650,660,669,675,692,704,715],
                   [-154,-157,-162,-166,-166.8,-166.5,-169,-172])
    toe=np.interp(u,[641,656,692,720],[-198,-194,-196,-200])
    dist=np.clip((bank-v)/(bank-toe),0,1)
    lip=np.interp(u,[641,654,661,676,690,704,715],[62.4,60.8,59.99,59.88,59.29,58.24,57.19])
    shore=lip+(56.22-lip)*(dist**.78)
    weight=np.clip((bank-v+1.8)/5.2,0,1)*np.clip((v-toe+9)/5,0,1)
    weight*=np.minimum(np.clip((u-642)/13,0,1),np.clip((713-u)/14,0,1))
    height+=(shore-height)*weight
    # The lake's north-west tip returns under the edge of the dining
    # slab. Keep the buried terrain out of the open water and flower beds.
    blend(height,u,v,751.01,762.28,-141.04,-117.56,np.minimum(height,52.581),2.181)


def muse_terrace(height, x, z):
    """Keep the public tennis court above the steps west of Muse C.

    VR 33712848 and 69984403 look up to the same wire fence that surrounds
    the court in 69984549. The ground grid is coarser than the landings.
    Leave the final metre of fill to the edge walls and individual treads.
    """
    u, v = local(x, z, -546, -141, -.451)
    # Aerials 92540878/9 resolve the two basketball courts at the same
    # level as the net court. The old shelf at the Muse lawn datum also
    # put the bend and the hillside crossing a storey too low. Lift the
    # bend together with the shelf, fading out on its three approaches.
    west_edge = np.clip((u+204.4)/34.6, 0, 1)
    north_edge = np.clip((v+182.7)/44.1, 0, 1)
    east_edge = np.clip((-u-60.2)/23.5, 0, 1)
    south_edge = np.clip((-v-12.9)/36.9, 0, 1)
    # Behind the playground keep the gradient on the outer walk. Under
    # the sports apron the final few metres are filled by the court slab.
    shelf = np.minimum(np.minimum(west_edge,north_edge),np.minimum(east_edge,south_edge))
    height[:] += 4.911*shelf
    # Fit the inside red footway and the road as one cross-section.
    # In 181b/267b their inner edge stays smooth above the tennis fence.
    ribbon(height, u, v, [
        (-147.957,-97.087,94.97), (-147.344,-81.263,94.357),
        (-146.992,-62.472,94.16), (-145.088,-56.432,94.058),
        (-141.506,-50.891,93.92), (-132.95,-42.983,93.61),
        (-115.27,-19.19,92.586), (-110.94,-4.364,91.242),
        (-109.92,12.1,89.019), (-109.016,38.5,84.375),
    ], 9.634, 6.32)
    apron = (u>-119)&(u<-65.3)&(v>-99.1)&(v<-29.2)
    height[apron] = np.clip(height[apron], 86.87, 87.011)
    toe = np.clip((-u-56.8)/10.1, 0, 1)
    west = np.clip((u+107.4)/11.2, 0, 1)
    north = np.clip((v+49.1)/11.1, 0, 1)
    south = np.clip((19.7-v)/14.6, 0, 1)
    rise = np.minimum(toe, west)*np.minimum(north, south)
    height[:] = np.where(rise > .001, np.maximum(height, 82.1+4.911*rise), height)

def ling_terrace(height,x,z):
    """Panorama 195. The forecourt meets the broadly level east branch.
    West of the fork the narrow grassy glade rises to the green pavilion.
    Keep these grades after the raster road fit that used the older trace.
    """
    a,b=local(x,z,-546,-141,-.451)
    u,v=local(a,b,-51.89,62.308,.01752)
    # Low landing beneath C's cycle shelters. No DSM steps on the walk.
    apron=np.interp(v,[-2,5,43,50,57],[82.098,80.53,80.53,80.22,78.46])
    blend(height,u,v,-19,.39,1.17,52,apron,5.6)
    approach=np.interp(b,[6,39,57,68,88,102,128,172],
                       [82.1,81.946,81.725,81.482,81.07,80.839,79.91,77.51])
    blend(height,a,b,-108,-70,35,116,approach,6.24)
    # A sunken parallelogram with a clear western exit. The slab,
    # galleries and ramp define the actual walking surfaces over the cut.
    m,n=local(x,z,-509.6,-53.22,-.69)
    blend(height,m,n,-37.71,13.27,-1.4,27.42,76.97,5.7)
    blend(height,m,n,-46.15,-31,5.9,26.14,76.72,5.17)
    # The open lane at the Ling portal passes one level below C.
    # Only the north-west branch climbs to the bicycle shelter.
    g,t=local(m,n,-49.514,35.421,.2425)
    blend(height,g,t,-20.07,12.27,-33.119,12.77,77.282,5.46)
    blend(height,g,t,-23.02,-10.677,-36.111,-8.2,79.976,4.17)
    blend(height,g,t,-22.01,-5.11,-30.31,-17.9,80.162,3.341)
    blend(height,g,t,-14.14,14.96,-4.7,15.7,77.59,3.88)
    blend(height,g,t,-5.331,10.18,-34.11,4.417,77.133,3.9)
    # Mild camber through the glade. Height at the eight-sided plinth
    # comes from intersecting the 181 and 195 rays through its finial.
    higher=np.interp(-a,[106,112,119,128,139,146,151],[81.47,81.52,82.31,84.034,85.03,85.61,85.714])
    blend(height,a,b,-162,-109,54,113,higher,11.7)
    blend(height,a,b,-160,-140,95,114,85.714,8.64)
    ribbon(height,a,b,[
         (-108.858,71.623,81.422),
         (-112.125,75.146,81.59),
         (-117.35,79.81,82.283),
         (-122.809,84.083,82.991),
         (-125.029,85.454,83.431),
         (-128.11,86.63,83.961),
         (-131.587,86.694,84.386),
         (-138.41,85.315,84.912),
         (-144.59,85.623,85.214),
         (-149.38,87.532,85.45),
         (-152.99,92.082,85.661),
         (-154.5,97.7,85.669),
         (-155.16,104.151,85.71)],2.627,4.57)
    ribbon(height,a,b,[(-107.19,56.95,81.725),(-91,56.96,81.8),
           (-71,57.171,80.763),(-55,57.34,80.759),(-40,57.81,82.1),(49.778,59.85,82.1)],5.47,3.87)
    ribbon(height,a,b,[
         (-115.27,-19.19,82.11),
         (-110.94,-4.364,82.11),
         (-109.92,12.1,82.101),
         (-109.016,38.5,81.95),
         (-108.213,49.93,81.831),
         (-107.194,56.942,81.725),
         (-104.599,68.299,81.48),
         (-103.18,73.202,81.362),
         (-99.37,88.46,81.066),
         (-95.385,104.46,80.81),
         (-87.881,128,79.91),
         (-69.614,171.74,77.51)],5.27,4.7)
    # A low, continuous granite apron is visible right out to the camera
    # in outdoor photo 10. Leave the drainage and tile surfaces above it.
    blend(height,u,v,-22.13,2.06,-3.46,45.53,80.473,4.91)
    blend(height,g,t,-4.963,4.581,-29.44,-10.8,76.741,5.07)


def western_verge(height, x, z):
    """Red walk seen above the net (267b) and from aerial 92540878.
    Connect the two views with a single grass bank above the west fence.
    The tennis and basketball platforms remain on the same contour.
    """
    u,v=local(x,z,-546,-141,-.451)
    road=np.interp(v,[-106,-75,-48,-19,0,21,43,57],[96.02,94.43,93.81,92.62,90.87,87.44,83.41,81.72])
    rim=np.interp(v,[-80,-55,-41,-20,-3,20,44],[-141.13,-139.74,-128.29,-109.75,-105.34,-104.51,-102.517])
    base=np.interp(v,[-68,-45,-29,0,8,20,44],[-119.14,-108.3,-96.33,-96.302,-96.45,-94.75,-96.73])
    foot=np.interp(v,[-80,-24,-3,7,21,43],[87.01,87.01,87.01,85.83,83.12,82.014])
    bank=foot+(road-foot)*np.clip((base-u)/(base-rim),0,1)
    west=np.clip((v+105)/32,0,1)*np.clip((48-v)/14,0,1)
    near=np.clip((u-rim+27.71)/16.11,0,1)*np.clip((base-u+3.256)/4.012,0,1)
    height[:]+=np.maximum(0,bank-height)*west*near
    ribbon(height,u,v,[
        (-146.91,-70.21,94.28), (-146.99,-62.47,94.05),
        (-145.08,-56.43,93.96), (-141.51,-50.89,93.88), (-132.95,-42.98,93.72),
        (-115.27,-19.19,92.62), (-110.94,-4.364,91.41),
        (-109.92,12.1,88.96), (-109.016,38.5,84.07),
        (-108.213,49.93,82.57), (-107.194,56.942,81.725)],5.35,4.855)
    # The eastern pavement stays flat beside the C-wing entrance,
    # including the area under the service centre's east-facing shops.
    blend(height,u,v,-53.28,-31.44,-101.43,-69.92,82.1,3.55)
    blend(height,u,v,-96.39,-65,-44.511,-3.193,87.011,3.12)
    blend(height,u,v,-118.86,-80.09,-97.27,-43.1,87.011,2.96)


def shaw_terrace(height, x, z):
    """End the drive beside the D planter. The covered stair drops
    to the east walk after the crossing (views 25, 94, 22).
    Keep the upper court and the service road at different levels.
    """
    u,v = lower(x,z)
    levels = np.interp(-v,[93.3,97.4,100,104.2,107,111.1,114,116,119.5,123.1],
                           [58.55,58.59,59.03,62.35,62.521,62.635,62.89,63.324,64.226,64.35])
    # The lane along block C descends more gradually than the short stair
    # under the canopy, with both verge lines at the same crossfall.
    side = np.interp(-v,[78,87.1,93.7,101.5,107,110.2,114.2,116.4,120,123.1],
                         [58.55,59.24,60.07,61.418,62.492,62.639,62.887,63.373,64.263,64.35])
    r = np.clip((u-157.1)/17.6,0,1)
    mixed = side+(levels-side)*(r*r*(3-2*r))
    blend(height,u,v,130.1,183.7,-123.1,-104.1,mixed,7.3)
    blend(height,u,v,150,162,-107.4,-86.3,mixed,6.173)
    blend(height,u,v,172.9,181.7,-104.25,-96.76,mixed,4.2)
