class IdleState {
    insertCoin(machine) {
        console.log("Coin inserted. Moving to PROCESSING state...");
        machine.setState(new ProcessingState());
    }

    selectItem(machine) {
        console.log("Insert a coin before selecting an item.");
    }

    dispense(machine) {
        console.log("Nothing to dispense in IDLE state.");
    }
}

// Need ProcessingState later
module.exports = IdleState;
const ProcessingState = require("./ProcessingState");
