const VendingMachine = require("./VendingMachine");

const machine = new VendingMachine();

console.log("\n--- USER FLOW ---");

machine.insertCoin();
machine.selectItem();
machine.dispense();

console.log("\n--- WRONG FLOW TEST ---");

machine.selectItem();  // invalid
machine.insertCoin();
machine.dispense();    // invalid
