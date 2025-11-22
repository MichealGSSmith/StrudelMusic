//Diesel Digital Management Copyright 2025


setcpm(90/4)

//rythem
$:note("48 60*2 63 [62 58] ").rev().sound("piano gm_electric_guitar_muted").lpf("400 850").attack(.1)._pianoroll({labels:1080})
$:note("48 60*2 63*[6,6.1] [62 58] ").sound("piano gm_electric_guitar_muted").lpf("400 850").attack(.1)._pianoroll({labels:1080})
//bass line 
$:note("<[24 22*2 28 26*2]>").sound("gm_acoustic_bass").lpf("750 340").attack(.2)._pianoroll({labels:1})



// Drum
$:s("hh*8").bank("RolandTR808").n("1")._punchcard()
$:s("bd*2").bank("RolandTR808").n(" 2 ")._punchcard({size:100})
$:s("hh*16").bank("ace").n("1").gain("[.45]")._punchcard()