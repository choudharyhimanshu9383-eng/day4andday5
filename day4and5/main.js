import { add, sub, mul, div } from "./day4.js";

console.log(add(10, 5));
console.log(sub(10, 5));
console.log(mul(10, 5));

try {
    console.log(div(10, 0));
} catch (e) {
    console.log(e.message);
}
//17.
import config from "./day4.js";

if (!config.env) {
    throw new Error("env is missing");
}

if (!config.port) {
    throw new Error("port is missing");
}

if (!config.dbUrl) {
    throw new Error("dbUrl is missing");
}

console.log(config.env);
console.log(config.port);
console.log(config.dbUrl);
//19.
import { upper, first, keys } from "./index.js";

console.log(upper("himanshu"));
console.log(first([10, 20, 30]));
console.log(keys({ name: "Ram", age: 20 }));