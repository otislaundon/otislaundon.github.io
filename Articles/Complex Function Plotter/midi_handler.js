if(navigator.requestMIDIAccess){
    navigator.requestMIDIAccess().then(MIDI_success, MIDI_failure);
}

function MIDI_failure() {
    console.log('Could not connect MIDI');
}

function MIDI_success(midiAccess) {
    midiAccess.addEventListener("statechange", updateMIDIDevices);

    const inputs = midiAccess.inputs;

    inputs.forEach(input => {
        input.addEventListener('midimessage', handleInput);
    });
}

controller_state = {
    "dial_1": 0,
    "dial_2": 0,
    "dial_3": 0,
    "dial_4": 0,
    "slider_1": 0,
    "slider_2": 0,
    "slider_3": 0,
    "slider_4": 0,
    "joystick_x": 64,
    "joystick_y": 64,
}

input_note_lookup = {
    18 : "dial_1",
    8 : "dial_2",
    7:"dial_3",
    6:"dial_4",
    5:"slider_1",
    4:"slider_2",
    3:"slider_3",
    2:"slider_4",
    16:"joystick_x",
    17:"joystick_y",
};

function handleInput(input) {

    const command = input.data[0];
    const note = input.data[1];
    const velocity = input.data[2];

    controller_state[input_note_lookup[note]] = velocity
    console.log(command, note, velocity);

    if(onMIDIInputChange)
        onMIDIInputChange();
}

function updateMIDIDevices(event){
    console.log("Update Devices");
    console.log(event);
}
