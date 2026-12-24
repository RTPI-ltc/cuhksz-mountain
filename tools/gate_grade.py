"""Upper gate, between the B3 drive, youth road and two retaining walls.

Distances are in the registered campus grid. Heights are visual estimates,
tying the difference measured in measure-upper-gate.py to the B3 floor.
"""
import numpy as np


def upper_gate(height, x, z, local, blend, ribbon):
    # Two exterior carriageways and the narrower slip road in panorama 189.
    # The junction is about twelve metres below the old extrapolation
    # from the sports terrace. Bring the road back up towards the tunnels.
    ribbon(height,x,z,[(-453,-531,71.23),(-423,-435,70.58),
        (-405.6,-385.8,70.46),(-393.2,-348.6,70.85),(-375.4,-294.1,71.21),
        (-361,-258,71.55),(-347,-228,71.46),(-254.66,-40.6,73.21)],11.2,11.7)
    ribbon(height,x,z,[(-497,-567,71.23),(-478.6,-507.7,71.16),
        (-461.2,-456,70.52),(-446,-411,70.89),(-428,-363,71.45),
        (-405,-303,71.96),(-383,-248,72.01),(-270.86,11,74.97)],12.9,11.8)
    ribbon(height,x,z,[(-517,-581,71.1),(-500,-525,71.55),(-479,-464,70.91),
        (-459,-404,71.57),(-451,-374,72.19),(-441,-348,72.28),
        (-426,-322,72.21),(-410,-294,72.49),(-383,-248,72.01)],12.2,12.7)
    # At the station end the street runs diagonally across the Minerva
    # grid. The last 55 m turn to face the gateway, then level out under
    # the lintel. Leave the parcel roof and the courts on their own datum.
    d, w = local(x,z,-560.947441,-273.997075,-.740)
    centre = np.interp(d,[0,27.8,34,50.28,79.53,105.3],[0,.12,.81,1.22,6.26,10.1])
    street = np.interp(d,[-22,-14,0,20,37,55,75,90,101],
                       [83.16,83.05,82.27,80.8,79.24,77.53,75.47,73.69,72.84])
    cross = w-centre
    u,v=local(x,z,-476.37,-337.58,-2.157)
    # Bank under the last residential wing. The level of the lower storeys
    # is independent of the public footway. Let the grass run out beneath
    # the stone tablet, and steepen towards the far end of the building.
    top = np.interp(u,[17,22,38,62,83,98,117],[.2,.8,10.7,13,16,23,24])
    toe = np.interp(u,[13,19,22,30,44,66,90,117],[5,12.5,17,25,35,41,46,53])
    t = np.minimum(np.clip((toe-v)/(toe-top),0,1),
                   np.clip((u-10+np.minimum(v,0)*.31)/26,0,1))
    bank = 72.84+23.32*(t*.77+.23*t*t*(3-2*t))
    blend(height,u,v,9,102,-.593*u+top+11,38+.16*u,bank,10)
    blend(height,u,v,-14,12,-8,29,72.84-.029*np.maximum(v-14,0),9)
    blend(height,u,v,9,20.5,4.53,21,72.84,4)
    blend(height,u,v,12,25,.942*u-4.15,29,72.84,2.1)
    # The far side is backed by the raised basketball and tennis courts.
    # Cut beneath their retaining wall before placing the court deck.
    blend(height,d,cross,-14,108,-18,8.7,street,9)
    blend(height,d,cross,25,104,-8,10.1,street,5.7)
    # Below the Minerva seats and the B3 fan the paving and wall have
    # independent surfaces. Keep terrain triangles beneath the paving.
    a,b=local(x,z,-590,-364,-.456)
    lower=np.interp(b,[37,49,55,66,72,78,86],[83.58,83.51,82.99,81.94,81.61,81.31,81.19])
    blend(height,a,b,-14.6,6.9,45,75,np.minimum(lower,height),6.21)
    blend(height,a,b,7,61,51,62,np.minimum(height,street+1.14),5.7)
    # The end of the road cuts through a wedge below the corner of
    # Minerva. Its visible surface is a bank between wall and plinth.
    blend(height,u,v,-9,13,-45,2,street,5.6)
    blend(height,u,v,-9,10,-7,13,72.84,3.4)


def gate_beds(height, x, z, local, blend):
    """Keep the fitted roadway under the overhanging sports and mail decks."""
    u,v=local(x,z,-476.37,-337.58,-2.157)
    # Ground solver regards the raised basketball apron as part of the
    # pedestrian network. It is one storey above the pavement. Only the
    # pavement contributes to the gradient on this piece of the road.
    d,w=local(x,z,-560.947441,-273.997075,-.740)
    street=np.interp(d,[40,50,62,75,83,87,92,102],[78.95,77.99,76.41,74.52,73.454,73.131,73.02,72.84])
    blend(height,u,v,-11.4,11.6,-57,4,street,9.8)
    blend(height,u,v,-12.1,12.1,-8.4,11.21,72.84,5.72)

    # The court is cast on a level deck. Only the outer terrace has to
    # meet the service drive behind it, not the road through the gateway.
    a,b=local(x,z,-546,-141,-.451)
    blend(height,a,b,103.18,161,-135,-84.74,np.minimum(height,81.194),2.83)
    blend(height,a,b,57,92,-119,-94,np.minimum(height,82.863),4.2)
    # The skirt of the south wing has a second break of slope below its
    # shaded pilotis. Replace the old, high ridge at the base of the rooms.
    low = np.interp(u,[15,20,25,31,36,47,64,97],[72.91,74.55,77.27,80.18,81.63,82.18,84.12,88.65])
    low -= np.clip(v-(u-24)*.419,0,18)*.491
    blend(height,u,v,20,63,-16,.42*u+1,np.minimum(height,np.maximum(72.51,low)),10.6)
