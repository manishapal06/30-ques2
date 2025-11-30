class ProcessingState {
    insertCoin(machine) {
        console.log("Coin already inserted. Please select an item.");
    }

    selectItem(machine) {
        console.log("Item selected. Moving to DISPENSING state...");
        machine.setState(new DispensingState());
    }

    dispense(machine) {
        console.log("You must select an item first.");
    }
}

module.exports = ProcessingState;
const DispensingState = require("./DispensingState");
