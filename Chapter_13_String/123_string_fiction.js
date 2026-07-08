
| Method | Example | Output | What It Does |
| ---------| ---------| ---------| --------------|
| length | "hello".length | 5 | Returns the number of characters in the string |
| includes() | "hello".includes("ell") | true | Checks if the string contains the given text |
| indexOf() | "hello".indexOf("l") | 2 | Returns the first index where the value is found |
| lastIndexOf() | "hello".lastIndexOf("l") | 3 | Returns the last index where the value is found |
| slice() | "hello".slice(1, 4) | "ell" | Extracts part of a string(end not included) |
| substring() | "hello".substring(1, 4) | "ell" | Similar to slice(), extracts characters between indexes |
| split() | "hello".split("") | ["h", "e", "l", "l", "o"] | Converts string into an array |
| toLowerCase() | "HELLO".toLowerCase() | "hello" | Converts all letters to lowercase |
| toUpperCase() | "hello".toUpperCase() | "HELLO" | Converts all letters to uppercase |
| trim() | " hello ".trim() | "hello" | Removes spaces from both ends |
| trimStart() | " hello".trimStart() | "hello" | Removes spaces from the beginning |
| trimEnd() | "hello ".trimEnd() | "hello" | Removes spaces from the end |
| replace() | "foo".replace("f", "b") | "boo" | Replaces the first matching value |
| replaceAll() | "a-a-a".replaceAll("a", "x") | "x-x-x" | Replaces all matching values |
| repeat() | "ha".repeat(3) | "hahaha" | Repeats the string specified times |
| startsWith() | "hello".startsWith("he") | true | Checks if string starts with given text |
| endsWith() | "hello".endsWith("lo") | true | Checks if string ends with given text |
| charAt() | "hello".charAt(1) | "e" | Returns character at the given index |
| at() | "hello".at(-1) | "o" | Returns character at index(supports negative indexes) |
| concat() | "Hello".concat(" JS") | "Hello JS" | Joins strings together |
| search() | "hello".search("l") | 2 | Searches and returns index of match |
| match() | "abc123".match(/\d+/) | ["123"] | Finds matching text using regex |
| padStart() | "5".padStart(3, "0") | "005" | Adds characters to the start until target length |
| padEnd() | "5".padEnd(3, "0") | "500" | Adds characters to the end until target length |
| localeCompare() | "a".localeCompare("b") | -1 | Compares strings alphabetically |
| valueOf() | "hello".valueOf() | "hello" | Returns primitive string value |
| toString() | (123).toString() | "123" | Converts value to string |
