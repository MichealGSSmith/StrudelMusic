//rythem

//$: note("e") .sound("sawtooth") .gain(".2")  ._pianoroll({labels:1})

$:s("supersaw").seg(8).lpf(tri.range(100, 5000).slow(2)) ._pianoroll({labels:1})
$:n(`<
[~ 0] 2 [0 2] [~ 2]
[~ 0] 1 [0 1] [~ 1]
[~ 0] 3 [0 3] [~ 3]
[~ 0] 2 [0 2] [~ 2]
>*4`).scale("C4:minor")
.sound("gm_synth_strings_1")


//Bass Line
$:note("<[28 36]*4 [34 41]*4 [36 43]*4 [42 35]*4>")
.sound("gm_synth_bass_1")
.gain("0.3")
._pianoroll({labels:1})

//Drumm
$: sound("hh*8 oh") .bank("RolandTR808") .gain(".3")._pianoroll({labels:1})
$: sound("bd ~ bd*2 ~") .bank("AkaiLinn") .gain(.3)._pianoroll({labels:1})