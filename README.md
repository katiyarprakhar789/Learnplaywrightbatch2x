# Learn Playwright Batch 2x

A learning repository for Playwright automation testing and JavaScript fundamentals.

## Repository Structure

```
LEARNPLAYWRIGHTBATCH2X/
├── Chapter_01_Basics/
│   ├── 01_Basics.js              # JavaScript basics - variables and operators
│   └── 02_Verify_setup.js        # Environment setup verification
│
├── Chapter_02_javascript_concept/
│   └── 05_JS_Basics.js           # JavaScript core concepts
│
├── Chapter_03_Identifiers_Literals/
│   ├── 06_identifier_rules.js    # JavaScript identifier rules and examples
│   ├── 07_Identifiers_Part2.js   # Naming conventions (camelCase, snake_case, etc.)
│   ├── 08_Comment_Types.js       # JavaScript comment styles
│   ├── VS_Code_keyboard_Shortcut_mac.md      # VS Code shortcuts for Mac
│   └── VS_Code_keyboard_Shortcut_windows.md  # VS Code shortcuts for Windows
│
├── Chapter_04_Javascript_concept/
│   ├── 09_var_let_const.js       # var vs let vs const comparison
│   ├── 10_functions.js           # Basic function definitions
│   ├── 11_var_explained.js       # var deep dive (function scope, hoisting)
│   ├── 12_let_explained.js       # let deep dive (block scope)
│   ├── 13_const_explained.js     # const deep dive (immutable binding)
│   └── 16_Hoisting.js            # Variable hoisting behavior
│
├── Chapter_05_literals/
│   ├── 22_literals.js            # JavaScript literals overview
│   ├── 23_null_vs_undefined.js   # null vs undefined comparison
│   └── 28_template_literals.js   # Template literals and string interpolation
│
├── Chapter_06_oprators/
│   ├── 30_Operators.js           # Assignment operators
│   ├── 31_arithmatic_oprators.js # Arithmetic operators
│   ├── 35_comparison_oprators.js # Comparison operators
│   ├── 36_loose_vs_strict.js     # Loose (==) vs strict (===) equality
│   ├── 38_confusing comparison.js # Edge cases and confusing comparisons
│   ├── 41_Ternary_oprators.js    # Ternary operator
│   ├── 42_typeof_oprator.js      # typeof operator
│   ├── 44_null_oprator.js        # Nullish coalescing operator (??)
│   └── 46_Ins_dec.js             # Increment and decrement operators
│
├── Chapter_07_if_else/
│   └── 48_if_else.js             # if, else if, and else statements
│
├── Chapter_08_Switch_statement/
│   ├── 59_switch.js              # Basic switch statement
│   ├── 60_swith_without_break.js # Switch fall-through behavior
│   ├── 62_real.js                # Real-world switch example (HTTP status codes)
│   └── 63_switch grop.js         # Grouping case labels
│
├── Chapter_09_User_input/
│   └── 68_user_input.js          # Taking user input with prompt()
│
├── Chapter_10_loops/
│   ├── 71_forloop.js             # For loop placeholder
│   └── 72_for_loop.js            # Basic for loop example
│
├── Chapter_11_Array/
│   ├── 83_Arrays.js              # Array basics and creation
│   ├── 86_Adding_and_removing_array.js    # push() and pop()
│   ├── 87_adding_removing_array2.js       # unshift() and shift()
│   ├── 89_searching.js           # indexOf(), lastIndexOf(), includes()
│   ├── 92_Array_sorting.js       # Array sorting methods
│   ├── 93_slicing_array.js       # slice() method
│   ├── 94_Concat_Array.js        # concat() and spread operator
│   └── 95_Array_checking.js      # Array.isArray(), every(), some()
│
└── Chapter_12_Functions/
    ├── 96_functions.js           # Basic function definition
    ├── 97_all_Types_of_basic_Functions.js   # Function types (args/return combos)
    ├── 102_Function_as_expression.js        # Function expressions
    └── 103_Arrow_function.js     # Arrow functions
```

## Chapters Overview

### Chapter 01: Basics
- Variable declarations and basic operations
- Environment setup verification

### Chapter 02: JavaScript Concepts
- Core JavaScript fundamentals

### Chapter 03: Identifiers & Literals
- **Identifier Rules** - Valid naming patterns, Unicode support, reserved words
- **Naming Conventions** - camelCase, PascalCase, snake_case, SCREAMING_SNAKE_CASE, Hungarian notation
- **Comment Types** - Single-line, multi-line, and JSDoc comments
- **VS Code Shortcuts** - Complete keyboard shortcut reference for Mac and Windows

### Chapter 04: JavaScript Concepts (Variables & Functions)
- **var vs let vs const** - Scope, hoisting, reassignment, and Temporal Dead Zone (TDZ)
- **Hoisting** - How variable declarations are lifted in JavaScript
- **Function Basics** - Defining and invoking functions

### Chapter 05: Literals
- **JavaScript Literals** - String, Number, BigInt, Boolean, Object, Array, RegExp
- **null vs undefined** - Differences, use cases, and common pitfalls
- **Template Literals** - Backtick strings, string interpolation with `${}`

### Chapter 06: Operators
- **Assignment Operators** - `=`, `+=`, `-=`, `*=`, `/=`
- **Arithmetic Operators** - `+`, `-`, `*`, `/`, `%`, `**`
- **Comparison Operators** - `==`, `===`, `!=`, `!==`, `>`, `<`, `>=`, `<=`
- **Loose vs Strict Equality** - Type coercion and best practices
- **Ternary Operator** - Conditional expressions with `? :`
- **typeof Operator** - Checking data types
- **Nullish Coalescing** - `??` operator for default values
- **Increment/Decrement** - Pre and post `++`/`--`

### Chapter 07: If/Else Statements
- Conditional logic with `if`, `else if`, and `else`
- Practical examples: age checks, even/odd, grading systems

### Chapter 08: Switch Statement
- **Basic Switch** - Matching values with `case` and `break`
- **Fall-through Behavior** - Omitting `break` intentionally
- **Real-world Examples** - HTTP status code handling
- **Case Grouping** - Multiple cases sharing the same logic

### Chapter 09: User Input
- Using `prompt()` for browser-based user input
- Input validation basics

### Chapter 10: Loops
- **For Loop** - Iterating with initialization, condition, and increment
- Loop control and practical patterns

### Chapter 11: Arrays
- **Array Basics** - Creation, indexing, mixed-type arrays
- **Adding/Removing Elements** - `push()`, `pop()`, `unshift()`, `shift()`
- **Searching** - `indexOf()`, `lastIndexOf()`, `includes()`
- **Sorting** - Default and custom comparator sorts
- **Slicing** - Extracting subarrays with `slice()`
- **Concatenation** - `concat()` and spread operator (`...`)
- **Checking Arrays** - `Array.isArray()`, `every()`, `some()`

### Chapter 12: Functions
- **Function Definitions** - Declaration, invocation, and return values
- **Function Types** - No args/no return, args/no return, no args/return, args/return
- **Function Expressions** - Assigning anonymous functions to variables
- **Arrow Functions** - Concise syntax with implicit return

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/katiyarprakhar789/Learnplaywrightbatch2x.git
   ```

2. Navigate to the project:
   ```bash
   cd Learnplaywrightbatch2x
   ```

3. Run JavaScript files with Node.js:
   ```bash
   node Chapter_01_Basics/01_Basics.js
   ```

## Technologies

- JavaScript (ES6+)
- Node.js
- Playwright (upcoming)

## Author

**Prakhar Katiyar**
- GitHub: [@katiyarprakhar789](https://github.com/katiyarprakhar789)

## License

This project is for educational purposes.
