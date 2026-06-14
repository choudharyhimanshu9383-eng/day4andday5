//1
try {
    throw new Error('oops')
} catch(e) {
    console.log(e.message, e instanceof Error)
} finally {
    console.log('done')
}
//output->oops true
//done//
//2.
try {
    null.x
} catch(e) {
    console.log(e.constructor.name)
}
//output->TypeError
//3.
try {
    try {
        throw 42
    }
    finally {
        console.log('inner')
    }
}
catch(e) {
    console.log('caught', e)
}
finally {
    console.log('outer')
}
//output->inner
//caught 42
//outer
//4.
function f() {
    try {
        return 1
    } finally {
        return 2
    }
}

console.log(f())
//output->2
//5.
async function go() {
    try {
        await Promise.reject('bad')
    }
    catch(e) {
        console.log(e)
    }
    finally {
        console.log('fin')
    }
}

go()
//output->bad
//fin
//6.
try {
    undeclaredVar
} catch(e) {
    console.log(e.constructor.name)
}
//output->ReferenceError
//8.
class AppError extends Error {
    constructor(msg, code) {
        super(msg);
        this.code = code;
    }
}

try {
    throw new AppError('fail', 404)
}
catch(e) {
    console.log(e.message, e.code, e instanceof Error)
}
//output->fail 404 true
//9.
try {
    JSON.parse('{bad}')
}
catch(e) {
    console.log(e instanceof SyntaxError)
}
//output->true
//10.
Promise.resolve()
.then(() => {
    throw new Error('p')
})
.catch(e => console.log('c', e.message));

try {
    throw new Error('s')
}
catch(e) {
    console.log('s', e.message)
}
//output->s s
//c p
//11.
const obj = {};
obj.foo.bar;
//output->TypeError
//11.Teeno Error se extend hon. Alag name aur extra property: field, statusCode, userId.
//Phir handle(err) function banao jo instanceof se sahi type detect kare.
class ValidationError extends Error {
    constructor(message, field) {
        super(message);
        this.field = field;
        this.name = "ValidationError";
    }
}

class NetworkError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.name = "NetworkError";
    }
}

class AuthError extends Error {
    constructor(message, userId) {
        super(message);
        this.userId = userId;
        this.name = "AuthError";
    }
}

function handle(err) {
    if (err instanceof ValidationError) {
        console.log("Validation Error:", err.field);
    }
    else if (err instanceof NetworkError) {
        console.log("Network Error:", err.statusCode);
    }
    else if (err instanceof AuthError) {
        console.log("Auth Error:", err.userId);
    }
    else {
        console.log("Unknown Error");
    }
}


handle(new ValidationError("Invalid Email", "email"));
handle(new NetworkError("Server Down", 500));
handle(new AuthError("Login Failed", 101));
//12.b===0 par custom DivisionByZeroError throw karo.
//Proper try/catch — error message console mein print ho.
class DivisionByZeroError extends Error {
    constructor() {
        super("Cannot divide by zero");
        this.name = "DivisionByZeroError";
    }
}

function safeDiv(a, b) {
    if (b === 0) {
        throw new DivisionByZeroError();
    }

    return a / b;
}

try {
    console.log(safeDiv(10, 2));
    console.log(safeDiv(10, 0));
}
catch(err) {
    console.log(err.message);
}
//13.
/*fn ko times baar retry kare. Har attempt pe error log ho.
Sab fail ho jaayein toh custom MaxRetriesError throw karo with attempt count.
*/
class MaxRetriesError extends Error {
    constructor(attempts) {
        super(`Failed after ${attempts} attempts`);
        this.attempts = attempts;
        this.name = "MaxRetriesError";
    }
}

async function retry(fn, times) {
    for (let i = 1; i <= times; i++) {
        try {
            return await fn();
        }
        catch (err) {
            console.log(`Attempt ${i} failed:`, err.message);

            if (i === times) {
                throw new MaxRetriesError(i);
            }
        }
    }
}

let count = 0;

async function test() {
    count++;

    if (count < 3) {
        throw new Error("Network Error");
    }

    return "Success";
}

retry(test, 5)
.then(res => console.log(res))
.catch(err => console.log(err.message));
//14.mathUtils.js: add, sub, mul, div (named exports). div zero pe throw kare.
//main.js mein sab import karke test karo.
export function add(a, b) {
    return a + b;
}

export function sub(a, b) {
    return a - b;
}

export function mul(a, b) {
    return a * b;
}

export function div(a, b) {
    if (b === 0) {
        throw new Error("Division by zero");
    }
    return a / b;
}
//15.logger.js mein log(level, msg) function. require se app.js mein import karo.
//module.exports ka sahi use explain karo — default vs named
function log(level, msg) {
    console.log(`[${level}] ${msg}`);
}

module.exports = { log };
//16.loadPlugin(name) function jo runtime par ./plugins/${name}.js load kare.
//Plugin exist nahi kare toh custom PluginNotFoundError with plugin name.
// doudt
//17.
//Object: { env, port, dbUrl }. Import karo, sab console karo.
//Koi value missing ho toh descriptive error throw karo.
const config = {
    env: "development",
    port: 3000,
    dbUrl: "mongodb://localhost:27017"
};

export default config;
//18.
//fn throw kare → { ok: false, error: e.message }
//fn succeed kare → { ok: true, data: result }
//Sync aur async dono handle kare.
function errorBoundary(fn) {
    return async (...args) => {
        try {
            const result = await fn(...args);

            return {
                ok: true,
                data: result
            };
        } catch (e) {
            return {
                ok: false,
                error: e.message
            };
        }
    };
}
//19.
//stringUtils.js, arrayUtils.js, objectUtils.js banaao.
//index.js se sab re-export karo. main.js mein index se import karo.
export function upper(str) {
    return str.toUpperCase();
}
//20.
//ms milliseconds ke baad custom TimeoutError throw kare.
//Promise.race() use karo. Dono (fetch + timeout) ka proper cleanup karo.
class TimeoutError extends Error {
    constructor() {
        super("Request Timed Out");
        this.name = "TimeoutError";
    }
}

async function fetchWithTimeout(url, ms) {
    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
        controller.abort();
    }, ms);

    try {
        const response = await fetch(url, {
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        return response;
    } catch (err) {
        clearTimeout(timeoutId);

        if (err.name === "AbortError") {
            throw new TimeoutError();
        }

        throw err;
    }
}
//21.on(event, cb), off(event, cb), emit(event, ...args) implement karo.
//Listener throw kare toh baaki listeners rok mat do — sab run hone chahiye.
class EventEmitter {
    constructor() {
        this.events = {};
    }

    on(event, cb) {
        if (!this.events[event]) {
            this.events[event] = [];
        }

        this.events[event].push(cb);
    }

    off(event, cb) {
        if (!this.events[event]) return;

        this.events[event] =
            this.events[event].filter(fn => fn !== cb);
    }

    emit(event, ...args) {
        if (!this.events[event]) return;

        this.events[event].forEach(fn => {
            try {
                fn(...args);
            } catch (err) {
                console.log("Listener Error:", err.message);
            }
        });
    }
}

// Test
const emitter = new EventEmitter();

emitter.on("msg", (name) => {
    console.log("Hello", name);
});

emitter.on("msg", () => {
    throw new Error("Failed");
});

emitter.on("msg", () => {
    console.log("Third Listener");
});

emitter.emit("msg", "Himanshu");


//22.try/catch/finally use karo.
//Valid JSON → parsed object. Invalid → null + error lo
function parseJSON(str) {
    try {
        return JSON.parse(str);
    } catch (err) {
        console.log("Error:", err.message);
        return null;
    } finally {
        console.log("Parsing Finished");
    }
}

console.log(parseJSON('{"name":"Ram"}'));
console.log(parseJSON('{bad}'));
//23.
const obj = { get val() { throw new Error('no') } };
try { const { val } = obj }
catch(e) { console.log(e.message) }
//output->no

//24.
function* gen() {
    try {
        yield 1;
        yield 2;
    }
    finally {
        yield 3;
    }
}

const g = gen();

console.log(
    g.next(),
    g.return('done'),
    g.next()
);
//output->{ value: 1, done: false }
//{, value: 3, done: false }
//{ value: 'done', done: true }
//25.
class E extends Error {}

const e = new E("test");

console.log(
    e instanceof E,
    e instanceof Error,
    e.name
);
//0utput->true true Error

//51.Top-level await — kab valid, kab error?
// file: main.js
//const m = await import('./mod.js');
//console.log(m.default, m.named);
// Kab chalega? Kab SyntaxError?
//PREDICT OUTPUT DAY 4 HARD
//doudt

//52.
try {
    eval('{{bad syntax{{')
}
catch(e) {
    console.log(e.name)
}
//output->SyntaxError
//53.
class HttpError extends Error {
    constructor(code) {
        super('HTTP ' + code);
        this.code = code;
        this.name = 'HttpError';
    }
}

const e = new HttpError(500);

console.log(
    e.message,
    e.stack?.split('\n')[0]
);
//0uput->HTTP 500 HttpError: HTTP 500
//54.Runtime behaviour mein kya farq hai?
//import x from './a.js' // ESM
//const x = require('./a.js') // CJS
// Execution order? Caching? Live bindin
//0utput-> doudt
//54.
const err = new TypeError('bad type');
console.log()
err instanceof TypeError,
err instanceof Error,
err instanceof RangeError
//0utput->true true false

//61.Pehle function ka output doosra ka input.
//Koi bhi step throw kare → PipelineError with step index.
//Async functions bhi support karo.
//doudt
//75.
//output->caught: sync
//77.->doudt
//80.->doudt
//83.Any function wrap kare.
//Error aane par log karo: { fnName, args, error, timestamp }.
//Original function ka return value preserve karo.
function withErrorLogging(fn) {

    let times = 0;

    return function(...args) {

        try {

            return fn(...args);

        } catch(err) {

            times++;

            console.log({
                fnName: fn.name,
                args,
                error: err.message,
                times
            });

            throw err;
        }
    };
}
//87->output
//range caught
//88.add(asyncFn) se queue mein dalo.
//Task fail ho → queue mat ruko — errors collect karo, baaki chalte rahe.
class AsyncQueue {

    constructor() {
        this.queue = [];
        this.running = false;
        this.errors = [];
    }

    add(asyncFn) {

        this.queue.push(asyncFn);

        if (!this.running) {
            this.process();
        }
    }

    async process() {

        this.running = true;

        while (this.queue.length > 0) {

            const task =
                this.queue.shift();

            try {

                await task();

            } catch(err) {

                console.log(
                    "Task Failed:",
                    err.message
                );

                this.errors.push(err);
            }
        }

        this.running = false;
    }
}
//89.output->Custom: msg
//91.->c.js,b.js,a,js
//94.Error Recovery UI
//Koi bhi action fail ho → user ko friendly error + Retry button.
//global window.onerror handler.
//Errors ka count dikhao — 'Try again' flow complete karo.
//->ind.js and index.html
//96.->doudt
//99.->doudt
