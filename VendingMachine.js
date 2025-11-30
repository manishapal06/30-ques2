const IdleState = require("./IdleState");

class VendingMachine {
    constructor() {
        this.currentState = new IdleState(); // starting state
    }

    setState(state) {
        this.currentState = state;
    }

    insertCoin() {
        this.currentState.insertCoin(this);
    }

    selectItem() {
        this.currentState.selectItem(this);
    }

    dispense() {
        this.currentState.dispense(this);
    }
}

module.exports = VendingMachine;
