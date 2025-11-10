input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showNumber(conte_de_pasos)
})
input.onButtonPressed(Button.A, function () {
    music.play(music.tonePlayable(330, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showIcon(IconNames.StickFigure)
    conte_de_pasos += 1
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    let conteo_de_pasos = 0
    basic.showNumber(conteo_de_pasos * Longitud_del_paso)
    basic.showString("MTS")
})
let conte_de_pasos = 0
let Longitud_del_paso = 0
let Conteo_de_pasos = 0
Longitud_del_paso = 0.6
basic.showNumber(0)
music.play(music.tonePlayable(165, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
