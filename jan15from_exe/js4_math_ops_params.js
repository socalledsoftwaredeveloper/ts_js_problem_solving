function mathOps(ops, value_1, value_2) {
    switch (ops) {
        case 'add': {
            console.log("Add of ".concat(value_1, " and ").concat(value_2, " is: ").concat(value_1 + value_2));
            break;
        }
        case 'sub': {
            console.log("Sub of ".concat(value_1, " and ").concat(value_2, " is: ").concat(value_1 - value_2));
            break;
        }
        case 'mul': {
            console.log("Mul of ".concat(value_1, " and ").concat(value_2, " is: ").concat(value_1 * value_2));
            break;
        }
        case 'div': {
            console.log("Div of ".concat(value_1, " and ").concat(value_2, " is: ").concat(value_1 / value_2));
            break;
        }
        default:
            console.log("Only Numbers with proper math operations are allowed");
    }
}
;
mathOps("add", 1, 2);
mathOps("sub", 10, 2);
mathOps("mul", 5, 2);
mathOps("div", 50, 2);
mathOps("some_invalid_ops", 1, 2);
