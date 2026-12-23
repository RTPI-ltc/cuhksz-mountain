import {universityLibrary} from './library.js'
import {studentCentre} from './student-centre.js'

export function drawLandmark(p,kit){
  if(p.osmId===544063811)universityLibrary(kit)
  else if(p.osmId===556004687)studentCentre(kit)
  else return false
  return true
}
