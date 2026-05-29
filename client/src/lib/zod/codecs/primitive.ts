import * as z from "zod"

// stringToNumber.decode("42.5");  // => 42.5
// stringToNumber.encode(42.5);    // => "42.5"
const stringToNumber = z.codec(z.string().regex(z.regexes.number), z.number(), {
  decode: (str) => Number.parseFloat(str),
  encode: (num) => num.toString(),
})

// stringToInt.decode("42");  // => 42
// stringToInt.encode(42);    // => "42"
const stringToInt = z.codec(z.string().regex(z.regexes.integer), z.int(), {
  decode: (str) => Number.parseInt(str, 10),
  encode: (num) => num.toString(),
})

// stringToBigInt.decode("12345");  // => 12345n
// stringToBigInt.encode(12345n);   // => "12345"
const stringToBigInt = z.codec(z.string(), z.bigint(), {
  decode: (str) => BigInt(str),
  encode: (bigint) => bigint.toString(),
})

// numberToBigInt.decode(42);   // => 42n
// numberToBigInt.encode(42n);  // => 42
const numberToBigInt = z.codec(z.int(), z.bigint(), {
  decode: (num) => BigInt(num),
  encode: (bigint) => Number(bigint),
})

// isoDatetimeToDate.decode("2024-01-15T10:30:00.000Z");  // => Date object
// isoDatetimeToDate.encode(new Date("2024-01-15"));       // => "2024-01-15T00:00:00.000Z"
const isoDatetimeToDate = z.codec(z.iso.datetime(), z.date(), {
  decode: (isoString) => new Date(isoString),
  encode: (date) => date.toISOString(),
})

// epochSecondsToDate.decode(1705314600);  // => Date object
// epochSecondsToDate.encode(new Date());  // => Unix timestamp in seconds
const epochSecondsToDate = z.codec(z.int().min(0), z.date(), {
  decode: (seconds) => new Date(seconds * 1000),
  encode: (date) => Math.floor(date.getTime() / 1000),
})

// epochMillisToDate.decode(1705314600000);  // => Date object
// epochMillisToDate.encode(new Date());     // => Unix timestamp in milliseconds
const epochMillisToDate = z.codec(z.int().min(0), z.date(), {
  decode: (millis) => new Date(millis),
  encode: (date) => date.getTime(),
})

// utf8ToBytes.decode("Hello, world!");  // => Uint8Array
// utf8ToBytes.encode(bytes);
const utf8ToBytes = z.codec(z.string(), z.instanceof(Uint8Array), {
  decode: (str) => new TextEncoder().encode(str),
  encode: (bytes) => new TextDecoder().decode(bytes),
})

// bytesToUtf8.decode(bytes);          // => "Hello, 世界!"
// bytesToUtf8.encode("Hello, 世界!");  // => Uint8Array
const bytesToUtf8 = z.codec(z.instanceof(Uint8Array), z.string(), {
  decode: (bytes) => new TextDecoder().decode(bytes),
  encode: (str) => new TextEncoder().encode(str),
})

// base64ToBytes.decode("SGVsbG8=");  // => Uint8Array([72, 101, 108, 108, 111])
// base64ToBytes.encode(bytes);       // => "SGVsbG8="
const base64ToBytes = z.codec(z.base64(), z.instanceof(Uint8Array), {
  decode: (base64String) => z.util.base64ToUint8Array(base64String),
  encode: (bytes) => z.util.uint8ArrayToBase64(bytes),
})

// base64urlToBytes.decode("SGVsbG8");  // => Uint8Array([72, 101, 108, 108, 111])
// base64urlToBytes.encode(bytes);      // => "SGVsbG8"
const base64urlToBytes = z.codec(z.base64url(), z.instanceof(Uint8Array), {
  decode: (base64urlString) => z.util.base64urlToUint8Array(base64urlString),
  encode: (bytes) => z.util.uint8ArrayToBase64url(bytes),
})

// stringToURL.decode("https://example.com/path");  // => URL object
// stringToURL.encode(new URL("https://example.com"));  // => "https://example.com/"
const stringToURL = z.codec(z.url(), z.instanceof(URL), {
  decode: (urlString) => new URL(urlString),
  encode: (url) => url.href,
})

// stringToHttpURL.decode("https://api.example.com/v1");  // => URL object
// stringToHttpURL.encode(url);                           // => "https://api.example.com/v1"
const stringToHttpURL = z.codec(z.httpUrl(), z.instanceof(URL), {
  decode: (urlString) => new URL(urlString),
  encode: (url) => url.href,
})

// uriComponent.decode("Hello%20World%21");  // => "Hello World!"
// uriComponent.encode("Hello World!");      // => "Hello%20World!"
const uriComponent = z.codec(z.string(), z.string(), {
  decode: (encodedString) => decodeURIComponent(encodedString),
  encode: (decodedString) => encodeURIComponent(decodedString),
})

const base64ToString = z.codec(z.base64url(), z.string(), {
  // decode: Base64 string -> UTF-8 string
  decode: (b64) => Buffer.from(b64, "base64").toString("utf-8"),
  // encode: UTF-8 string -> Base64 string
  encode: (str) => Buffer.from(str, "utf-8").toString("base64"),
})

export {
  base64ToString,
  base64ToBytes,
  base64urlToBytes,
  bytesToUtf8,
  epochMillisToDate,
  epochSecondsToDate,
  isoDatetimeToDate,
  numberToBigInt,
  stringToBigInt,
  stringToHttpURL,
  stringToInt,
  stringToNumber,
  stringToURL,
  uriComponent,
  utf8ToBytes,
}
