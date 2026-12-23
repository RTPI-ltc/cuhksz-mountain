"""Plant the forest edge and the open parkland separately from the regional DEM.

The boundaries follow the visible canopy lines in public campus panoramas.
They are approximate. All positions and foliage are generated locally.
"""
import math
import numpy as np
from scipy.spatial import cKDTree
from PIL import Image, ImageDraw
from precincts import ANGLE

def understory(t,items):
    west,north,scale=-1190,-787,2
    mask=Image.new('L',(4480,3520))
    pencil=ImageDraw.Draw(mask)
    def coords(P):
        return [((x-west)*scale,(z-north)*scale) for x,z in P]
    def rotated(P,ref):
        a,b,theta=ref
        return [(a+math.cos(theta)*u-math.sin(theta)*v,b+math.sin(theta)*u+math.cos(theta)*v) for u,v in P]
    def plant(P,kind=3,ref=None):
        pencil.polygon(coords(rotated(P,ref) if ref else P),kind)
    def lower(P,kind=3):
        plant(P,kind,(293.5,287.5,ANGLE))

    # 1 = spaced planting, 2 = garden shade, 3 = hillside, 4 = forest.
    lower([(-212,-166),(-128,-278),(842,-285),(871,-160),(787,-196),
           (744,-173),(675,-170),(633,-100),(581,-92),(546,-95),(544,-116),
           (254,-121),(241,-103),(211,-95),(189,-116),(163,-189),
           (129,-170),(88,-147),(2,-143),(-102,-169)],4)
    lower([(-75,-51),(-28,-124),(39,-144),(51,-102),(21,-26),
           (-56,-32),(-69,-38)],4)
    lower([(-125,-161),(-44,-125),(-69,-73),(-132,-102)],2)
    lower([(-204,-63),(-154,-161),(-137,-161),(-173,-76),(-191,-66)],1)
    lower([(-71,-26),(-27,-16),(1,-14),(-6,9),(-45,5)],2)
    lower([(16,-23),(41,-100),(52,-89),(59,-28)],2)
    lower([(240,-87),(306,-104),(316,-52),(322,-18),(246,-20)],2)
    lower([(242,-93),(266,-103),(280,-106),(255,-38),(251,-23),(240,-28)],3)
    lower([(389,-101),(519,-104),(521,-94),(401,-96)],2)
    lower([(527,-89),(587,-130),(675,-144),(651,-106),(609,-94),(568,-89),
           (547,-45),(536,-58)],2)
    lower([(539,-53),(553,-84),(605,-82),(631,-64),(646,-43),(608,-50),(571,-46)],2)
    lower([(673,-161),(734,-159),(738,-139),(651,-120)],1)
    lower([(-241,126),(-39,110),(-8,117),(35,121),(178,134),(219,131),
           (365,135),(471,134),(565,135),(816,140),(878,156),(877,182),
           (545,155),(248,154),(-233,149)],3)
    lower([(179,47),(235,45),(232,85),(192,85),(182,75)],3)
    lower([(137,94),(233,98),(231,128),(143,126)],2)
    lower([(244,100),(272,100),(722,104),(783,96),(784,127),(698,124),
           (625,115),(569,120),(523,124),(242,125)],2)
    lower([(139,43),(221,43),(214,82),(189,77),(176,45)],1)
    lower([(130,32),(112,49),(118,125),(128,126)],2)
    lower([(220,67),(426,84),(515,77),(518,101),(240,104)],1)
    # Open space beside the main stair and flat garden courts remains clear.
    lower([(569,34),(619,34),(621,154),(562,154)],0)
    lower([(193,-40),(213,-46),(242,-29),(234,-13),(157,-16),(157,-33)],0)
    lower([(152,-197),(200,-211),(204,-125),(153,-110)],0)

    # Upper Campus. Trees on the brow of the villa hill continue round the
    # rear of Ling. The grass in front of the pavilion is left open.
    plant([(-827,-228),(-755,-220),(-682,-139),(-578,-56),
           (-570,-1),(-596,66),(-731,74),(-785,56),(-815,2)],4)
    plant([(-775,-89),(-692,-114),(-637,-48),(-596,-34),(-572,0),
           (-599,37),(-708,30),(-757,-12)],1)
    plant([(-648,-72),(-620,-71),(-582,-52),(-565,-20),(-586,-2),(-608,-24)],3)
    plant([(-678,25),(-621,50),(-550,67),(-538,76),(-673,74)],3)
    plant([(-687,-128),(-643,-106),(-600,-66),(-620,-53),(-658,-68)],2)
    plant([(-618,-72),(-577,-74),(-532,-118),(-515,-109),(-580,-46),(-624,-54)],1)
    plant([(-435,-299),(-386,-228),(-314,-97),(-333,-91),(-396,-138),(-420,-191)],4)
    plant([(-452,-274),(-398,-178),(-391,-114),(-430,-94),(-438,-135),(-426,-153)],3)
    plant([(-455,-125),(-421,-149),(-373,-106),(-391,-66),(-435,-79)],2)
    plant([(-525,-82),(-493,-85),(-480,-68),(-462,-61),(-437,-41),(-454,-30),(-503,-65)],2)
    plant([(-490,-8),(-446,-26),(-414,10),(-431,55),(-488,35)],3)
    plant([(-414,55),(-381,41),(-340,51),(-335,72),(-424,88)],3)
    plant([(-765,-373),(-701,-420),(-581,-468),(-531,-476),(-505,-473),(-511,-461),
           (-689,-397),(-729,-329),(-751,-308)],2)
    plant([(-802,-415),(-707,-431),(-704,-305),(-769,-239),(-826,-276)],2)
    plant([(-719,-280),(-627,-323),(-593,-272),(-673,-246),(-707,-226)],2)
    plant([(-487,-322),(-441,-345),(-418,-294),(-455,-274)],2)
    plant([(-643,-215),(-601,-245),(-566,-254),(-505,-191),(-517,-166),(-599,-215)],1)
    plant([(-701,-234),(-668,-209),(-629,-163),(-645,-138),(-685,-145),(-720,-179)],1)

    # The 194 crossing is open between the two grass verges. Retain
    # long sightlines between the lettered towers and Duan Family College.
    plant([(-753,-230),(-738,-263),(-724,-289),(-708,-301),(-704,-278),
           (-647,-248),(-637,-216),(-687,-187),(-701,-132),(-735,-149)],0)
    plant([(-630,-58),(-607,-74),(-569,-73),(-552,-19),(-580,-2),(-598,26),
           (-637,20),(-635,-22)],0)
    plant([(-757,-264),(-739,-295),(-723,-339),(-707,-378),(-691,-414),
           (-681,-443),(-635,-437),(-651,-395),(-703,-293),(-719,-244)],0)
    # The lower university drive and the planted corners around the concert
    # buildings. The mid-campus courts and the lake have separate planters.
    plant([(-535,143),(-387,122),(-162,81),(-165,155),(-249,311),
           (-332,318),(-395,365),(-449,340),(-488,266)],4)
    plant([(-625,123),(-531,127),(-515,249),(-577,265),(-596,186)],3)
    plant([(-539,277),(-487,271),(-461,355),(-509,376),(-561,373)],3)
    plant([(-535,361),(-465,357),(-417,373),(-436,401),(-487,388)],2)
    plant([(-422,548),(-371,558),(-414,595),(-408,678),(-427,700),(-454,598)],4)
    plant([(-137,419),(-61,435),(-15,552),(-89,569)],3)
    plant([(-110,355),(-34,348),(-80,380),(-139,386)],2)
    plant([(-507,493),(-453,444),(-430,446),(-433,541),(-477,519)],2)
    # Exclusions for newer structures, terraces, and non-OSM landscaping.
    for a,b,w,d,theta in [(-716,-48,34,30,-.561),(-670,-58,23,26,-.561),
                          (-655,-21,15,17,-.561),(-546,-141,67,44,-.451),
                          (-570,-336,101,37,-.456),(-475,64,34,34,.657),
                          (-636,13,20,16,0),(-604,-327,21,55,-.456),
                          (-456,-235,37,33,-.451),(-486,-181,43,30,1.13),
                          (-414,500,24,40,0),(-326,391,38,21,-.35)]:
        plant([(-w,-d),(-w,d),(w,d),(w,-d)],0,(a,b,theta))
    plant([(-616,205),(-568,225),(-526,252),(-562,297),(-640,293)],0)
    plant([(-489,392),(-428,401),(-403,421),(-457,438)],0)
    plant([(-451,-6),(-410,-23),(-398,16),(-398,28),(-415,20)],0)
    plant([(-720,-167),(-663,-186),(-634,-162),(-672,-143)],0)
    plant([(-444,94),(-408,69),(-390,160),(-460,233)],0)
    # Planting exclusion widths account for the size of the crown. Make
    # space for bus stops, handrails and the wider roads seen in the photos.
    for kind,pad in [('building',3.7),('water',3.2),('pitch',2.7),('road',2.66)]:
        for obj,P in items(kind):
            if obj.get('tunnel'):continue
            p=coords(P)
            if kind!='road':
                pencil.polygon(p,0)
                pencil.line(p,0,width=round(pad*scale*2),joint='curve')
            else:
                w=obj.get('width',2)
                pencil.line(p,0,width=round(scale*(w+pad*(2.65 if w>=4 else 1.36))),joint='curve')
    # Jittered spacing avoids conspicuous rows of identical crowns. Add only
    # where the DEM population leaves gaps, especially on formerly bare slopes.
    z,x=np.where(np.asarray(mask)[::8,::8])
    rng=np.random.default_rng(453)
    X=4*x+west+rng.uniform(-1.95,1.95,len(x))
    Z=4*z+north+rng.uniform(-1.95,1.95,len(x))
    U=(scale*(X-west)).astype(int)
    V=(scale*(Z-north)).astype(int)
    cover=np.asarray(mask)[V,U]
    density=np.array([0,.18,.47,.75,.92])[cover]
    keep=(rng.random(len(cover))<density)
    q=cover[keep]
    pos=np.stack([X[keep],Z[keep]],axis=1)
    radii=rng.uniform(.68,1.23,len(pos))*np.array([0,2.85,3.84,4.47,5.89])[q]
    d,i=cKDTree(t[:,:2]).query(pos)
    valid=d>np.maximum(2.43,t[i,2]*.39+radii*.28)
    if not valid.any():return t
    r=np.column_stack((pos,radii,rng.uniform(.049,1,len(pos)),q<3))
    return np.vstack([t,r[valid]])


def clearance(t,plan):
    """Remove automatically seeded trees from the finished plazas and roofs.

    Medium grey = footpaths, light grey = roadways, courts and hand planting,
    white = structure. Foliage may overhang a path but not the roof next to it.
    """
    if not plan.is_file():
        return t
    from scipy.ndimage import distance_transform_edt
    mask=np.array(Image.open(plan).convert('L'))
    x,z,r=t[:,:3].T
    i,j=(x+1200).astype(int),(z+1000).astype(int)
    local=(i>=0)&(j>=0)&(i<mask.shape[1])&(j<mask.shape[0])
    def near(value):
        return distance_transform_edt(mask<value)[j[local],i[local]]
    keep=np.ones(len(t),bool)
    R=r[local]
    # The near crown has leaning branches and offset leaf cards. Its
    # horizontal envelope is larger than the middle-distance silhouette.
    # Taper the outer row instead of opening a bare belt around every roof.
    # Half a raster cell accommodates quantisation of a tree's position.
    gap=near(195)
    outer=np.where(t[local,4]>0,1.25,1.51)
    reduced=np.minimum(R,(gap-.52)/outer)
    keep[local]=(near(46)>=1.1)&(near(126)>.435*R)&(reduced>=.62*R)
    t[local,2]=reduced
    print(int((~keep).sum()),'planting conflicts excluded')
    return t[keep]
