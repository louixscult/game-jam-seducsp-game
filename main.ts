
/**
 *
 * '||`                                                  '||`   ||
 *  ||                   ''                               ||    ||
 *  ||  .|''|, '||  ||`  ||  \\  // ('''' .|'', '||  ||`  ||  ''||''
 *  ||  ||  ||  ||  ||   ||    ><    `'') ||     ||  ||   ||    ||
 * .||. `|..|'  `|..'|. .||. //  \\ `...' `|..'  `|..'|. .||.   `|..'
 *
 * This script has created by louixscult
 *
 * Copyright louixscult (Luiz Guilherme), all rights reserved
 *
 * Linktree: linktr.ee/louixscult
 *
 */

const CAR_ID = "car"
const MOTOCYCLE_ID = "motocycle"

let LEFT_DIRECTION_ID = "left"
let RIGHT_DIRECTION_ID = "right"

let registredVehicles: { [vehicleId: string]: game.LedSprite } = {};
let selectedVehicle = CAR_ID
let vehicleDirection = LEFT_DIRECTION_ID

function startGame()
{
    registredVehicles[CAR_ID] = game.createSprite(2, 3)
    registredVehicles[MOTOCYCLE_ID] = game.createSprite(1, 0)
}

function getVehicle()
{
    return registredVehicles[selectedVehicle]
}

function changeVehicle(vehicle: string)
{
    selectedVehicle = vehicle
    music.play(music.stringPlayable("C5 C5 C5 C5 A A A A ", 500), music.PlaybackMode.UntilDone)
}

input.onButtonPressed(Button.A, function () {
    getVehicle().move(-1)
})

input.onButtonPressed(Button.B, function () {
    getVehicle().move(1)
})

input.onLogoEvent(TouchButtonEvent.Touched, function () {
    if (selectedVehicle == CAR_ID) {
        changeVehicle(MOTOCYCLE_ID)
    } else if (selectedVehicle == MOTOCYCLE_ID) {
        changeVehicle(CAR_ID)
    } else {
        console.error(selectedVehicle + ' is a invalid vehicle')
    }
})

startGame()
