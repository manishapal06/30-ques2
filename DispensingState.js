class DispensingState {
    insertCoin(machine) {
        console.log("Please wait… currently dispensing.");
    }

    selectItem(machine) {
        console.log("Already selected. Dispensing item...");
    }

    dispense(machine) {
        console.log("Dispensing item...");
        console.log("Returning to IDLE state.");
        machine.setState(new IdleState());
    }
}

module.exports = DispensingState;
const IdleState = require("./IdleState");
