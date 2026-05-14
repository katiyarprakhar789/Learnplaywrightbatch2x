// ==========================================
// IDENTIFIERS IN JAVASCRIPT
// ==========================================
// An identifier is a name given to variables, functions, classes, etc.
// Rules:
// 1. Can contain: letters, digits, underscore _, dollar $
// 2. Cannot START with a digit
// 3. Case-sensitive (name, Name, NAME are different)
// 4. Can contain Unicode letters
// 5. Cannot use reserved keywords in most contexts


// ---------- 1. BASIC VALID IDENTIFIERS ----------

let name = "John"
let age = 25
let _private = "hidden"
let $jq = "jQuery style"
let a1 = "letter then digit"
let x_y = "snake case"

console.log("Basic valid identifiers:", name, age, _private, $jq, a1, x_y)


// ---------- 2. NAMING CONVENTIONS ----------

// camelCase (most common for variables & functions in JS)
let firstName = "Prakhar"
let lastName = "Katiyar"

// PascalCase (used for classes & constructors)
let UserName = "ClassStyle"

// snake_case
let user_name = "snake_style"
let total_score = 100

// SCREAMING_SNAKE_CASE (constants)
const MAX_SIZE = 100
const PI_VALUE = 3.14

// Hungarian notation (type prefix) - older style
let strName = "string"
let bIsReady = true
let nCount = 5

console.log("Naming conventions:", firstName, UserName, user_name, MAX_SIZE, PI_VALUE)


// ---------- 3. UNDERSCORE & DOLLAR IDENTIFIERS ----------

// Single underscore (often means private / unused)
let _ = "lodash style"
let __ = "double underscore"

// Leading underscore = private by convention
let _internal = "private variable"
let _count = 0

// Dollar sign
let $ = "single dollar"
let $$ = "double dollar"
let $element = "DOM element"
let _$_ = "mixed underscores and dollar"

console.log("Special chars:", _, $, _internal, $element)


// ---------- 4. UNICODE IDENTIFIERS ----------

let имя = "Russian name"
let 名前 = "Japanese name"
let 이름 = "Korean name"
let 名前 = "Chinese name"
let π = 3.14159 // Greek pi
let λ = "lambda"

console.log("Unicode identifiers:", имя, 名前, 이름, 名前, π, λ)


// ---------- 5. LONG & DESCRIPTIVE IDENTIFIERS ----------

let customerAccountBalance = 5000
let totalNumberOfActiveUsersInTheSystem = 150
let isUserCurrentlyLoggedInAndAuthenticated = true
let httpRequestTimeoutInMilliseconds = 3000

console.log("Long identifiers:", customerAccountBalance, totalNumberOfActiveUsersInTheSystem)


// ---------- 6. SHORT & SINGLE LETTER IDENTIFIERS ----------

let i = 0 // loop index
let j = 1 // nested loop
let k = 2 // another nested loop
let x = 10 // coordinate
let y = 20 // coordinate
let z = 30 // coordinate
let a = 1
let b = 2
let c = 3

console.log("Short identifiers:", i, j, k, x, y, z, a, b, c)


// ---------- 7. VALID BUT STRANGE / CONFUSING IDENTIFIERS ----------

let O0o = "capital O, zero, small o" // confusing!
let l1I = "lowercase l, one, uppercase i" // very confusing!
let ______ = "many underscores"
let $$$$$ = "many dollars"
let _$_$ = "pattern"
let oO0O0o = "alternating"

console.log("Strange but valid:", O0o, l1I, ______)


// ---------- 8. FUNCTION IDENTIFIERS ----------

function greet() { return "hello" }
function sayHello() { return "hi" }
function _helper() { return "helper" }
function $init() { return "init" }
function calculateTotalScore() { return 100 }
function 欢迎() { return "welcome in Chinese" }

console.log("Function identifiers:", greet(), sayHello(), _helper(), $init(), calculateTotalScore(), 欢迎())


// ---------- 9. CLASS IDENTIFIERS (PascalCase) ----------

class Person {}
class BankAccount {}
class _PrivateClass {}
class $Special {}
class 学生 {} // means Student in Chinese

console.log("Class identifiers created:", Person.name, BankAccount.name, 学生.name)


// ---------- 10. OBJECT PROPERTY IDENTIFIERS ----------

let obj = {
    key: "value",
    _privateProp: 1,
    $special: 2,
    "any-string": 3, // quoted string key (not a pure identifier, but valid property)
    123: "numeric key", // numeric key (converted to string)
    normalKey: 4,
    国家: "country"
}

console.log("Object properties:", obj.key, obj._privateProp, obj.$special, obj.normalKey, obj.国家)


// ---------- 11. RESERVED WORDS (cannot use as identifiers in most cases) ----------

// INVALID identifiers - uncommenting any will throw SyntaxError:
// let break = 1
// let case = 2
// let catch = 3
// let class = 4
// let const = 5
// let continue = 6
// let debugger = 7
// let default = 8
// let delete = 9
// let do = 10
// let else = 11
// let export = 12
// let extends = 13
// let finally = 14
// let for = 15
// let function = 16
// let if = 17
// let import = 18
// let in = 19
// let instanceof = 20
// let new = 21
// let return = 22
// let super = 23
// let switch = 24
// let this = 25
// let throw = 26
// let try = 27
// let typeof = 28
// let var = 29
// let void = 30
// let while = 31
// let with = 32
// let yield = 33
// let enum = 34
// let await = 35
// let implements = 36
// let interface = 37
// let package = 38
// let private = 39
// let protected = 40
// let public = 41
// let static = 42
// let let = 43

console.log("Reserved words commented above - they CANNOT be used as identifiers")


// ---------- 12. CONTEXTUAL KEYWORDS (avoid as identifiers, but technically allowed in some contexts) ----------

// 'await' inside async functions - restricted
// 'yield' inside generators - restricted

// Some are allowed in non-strict mode or specific contexts, but best to avoid:
let nameOf = "avoid confusion" // 'of' is safe actually
let myAsync = "async is a reserved-like word"
let target = "target"
let meta = "meta"

console.log("Contextual keywords (avoid):", nameOf, myAsync, target, meta)


// ---------- 13. STRICT MODE RESTRICTED IDENTIFIERS ----------

// In strict mode, these are also reserved:
// implements, interface, let, package, private, protected, public, static, yield

"use strict"
// let let = 1  // ERROR in strict mode
// let static = 2 // ERROR in strict mode

console.log("Strict mode restricts additional keywords (see comments)")


// ---------- 14. SUMMARY ----------

console.log("\n=== IDENTIFIER RULES SUMMARY ===")
console.log("Valid start chars: letter, _, $")
console.log("Valid continuation: letter, digit, _, $")
console.log("Case-sensitive: myVar !== myvar !== MYVAR")
console.log("Unicode allowed: имя, 名前, π")
console.log("Reserved words: break, case, catch, class, const, continue, debugger, default, delete, do, else, export, extends, finally, for, function, if, import, in, instanceof, new, return, super, switch, this, throw, try, typeof, var, void, while, with, yield, enum, await")
console.log("Strict mode extras: implements, interface, let, package, private, protected, public, static")
