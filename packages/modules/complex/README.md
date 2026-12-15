# Complex Numbers

A JavaScript module for working with complex numbers, providing arithmetic operations, polar representation, trigonometric functions, random generation, and support for arrays and matrices.

Part of the **Numz** ecosystem, also available as a standalone package.

## Installation

Install the standalone package using your preferred package manager:

- npm : 
```bash
npm i @zikojs/complex
```
- pnpm :
```bash
pnpm add @zikojs/complex
```
- yarn : 
```bash
yarn add @zikojs/complex
```

Alternatively, install `numz` to use Complex as one of its modules:

## Import

The module is available through two import paths.

**Standalone package:**

```js
import { Complex, complex } from "@zikojs/complex";
```

**Through Numz:**

```js
import { Complex, complex } from "numz/complex";
```

Both provide the same API.

## Introduction

A complex number is represented in Cartesian form:

\[
c = a + bi
\]

Where:

- \(a\) is the real part.
- \(b\) is the imaginary part.
- \(i\) is the imaginary unit, where \(i^2 = -1\).

Create a complex number using the `Complex` constructor or the `complex()` factory:

```js
const c1 = new Complex(3, 4);
const c2 = complex(3, 4);

console.log(c1.toString()); // "3+4*i"
console.log(c1.a);          // 3
console.log(c1.b);          // 4
```

## Creating Complex Numbers

### `new Complex(a?, b?)`

Creates a complex number from its real and imaginary parts.

| Parameter | Type | Default | Description |
|---|---|---|---|
| `a` | `number` | `0` | Real part |
| `b` | `number` | `0` | Imaginary part |

```js
const c1 = new Complex();
const c2 = new Complex(5);
const c3 = new Complex(3, 4);
```

The constructor also supports existing complex numbers and object representations:

```js
const c1 = new Complex(existingComplex);

const c2 = new Complex({ a: 3, b: 4 });
const c3 = new Complex({ z: 5, phi: Math.PI / 4 });
```

Supported object representations include:

| Object | Representation |
|---|---|
| `{ a, b }` | Cartesian |
| `{ a, z }` | Real part and magnitude |
| `{ a, phi }` | Real part and phase |
| `{ b, z }` | Imaginary part and magnitude |
| `{ b, phi }` | Imaginary part and phase |
| `{ z, phi }` | Polar |

### `complex(a?, b?)`

A factory function providing a unified interface for creating complex numbers, arrays of complex numbers, and complex matrices.

```js
const c = complex(3, 4);

const copy = complex(c);

const polar = complex({
    z: 5,
    phi: Math.PI / 4
});
```

See [Complex Factory](#complex-factory) for additional capabilities.

## Properties and Getters

### `a`

The real part of the complex number.

```js
const c = new Complex(3, 4);

console.log(c.a); // 3
```

### `b`

The imaginary part of the complex number.

```js
console.log(c.b); // 4
```

Both `a` and `b` are mutable properties.

### `z`

Returns the magnitude (modulus):

\[
z = |c| = \sqrt{a^2+b^2}
\]

```js
const c = new Complex(3, 4);

console.log(c.z); // 5
```

### `phi`

Returns the phase angle in radians:

\[
\phi = \operatorname{atan2}(b,a)
\]

```js
const c = new Complex(3, 4);

console.log(c.phi);
```

### `conj`

Returns the complex conjugate:

\[
\overline{c}=a-bi
\]

```js
const c = new Complex(3, 4);

console.log(c.conj.toString()); // "3-4*i"
```

Returns a new `Complex` instance without modifying the original.

### `inv`

Returns the normalized conjugate according to the current implementation:

\[
\frac{\overline{c}}{|c|}
\]

```js
const c = new Complex(3, 4);

console.log(c.inv.toString()); // "0.6-0.8*i"
```

Note: This is not the conventional multiplicative inverse. The mathematical inverse is \(\overline{c}/|c|^2\).

### `expo`

Returns the polar representation as a two-element array:

\[
[z,\phi]
\]

```js
const c = new Complex(3, 4);

console.log(c.expo); // [5, atan2(4, 3)]
```

### `sqrt`

Returns the square root.

```js
const c = new Complex(3, 4);

console.log(c.sqrt);
```

### `cbrt`

Returns the cube root.

```js
const c = new Complex(3, 4);

console.log(c.cbrt);
```

### `log`

Returns `complex(this.z, this.phi)` in the current implementation.

```js
const c = new Complex(3, 4);

console.log(c.log);
```

Note: This is currently a magnitude-phase representation, not the conventional complex logarithm.

### `cos`

Returns the complex cosine:

\[
\cos(a+bi)=\cos(a)\cosh(b)-i\sin(a)\sinh(b)
\]

```js
const c = new Complex(1, 2);

console.log(c.cos);
```

### `sin`

Returns the complex sine:

\[
\sin(a+bi)=\sin(a)\cosh(b)+i\cos(a)\sinh(b)
\]

```js
const c = new Complex(1, 2);

console.log(c.sin);
```

### `tan`

Returns the complex tangent:

\[
\tan(a+bi)=
\frac{\sin(2a)}{\cos(2a)+\cosh(2b)}
+i\frac{\sinh(2b)}{\cos(2a)+\cosh(2b)}
\]

```js
const c = new Complex(1, 2);

console.log(c.tan);
```

### `__mapfun__`

A compatibility marker used by `mapfun` to identify complex numbers.

```js
const c = new Complex(3, 4);

console.log(c.__mapfun__); // true
```

## Instance Methods

Arithmetic instance methods mutate the current instance and return `this`, allowing method chaining.

### `add(...c)`

Adds one or more real or complex numbers.

\[
(a+bi)+(x+yi)=(a+x)+(b+y)i
\]

```js
const c = new Complex(2, 3);

c.add(4, new Complex(1, 2));

console.log(c.toString()); // "7+5*i"
```

### `sub(...c)`

Subtracts one or more real or complex numbers.

\[
(a+bi)-(x+yi)=(a-x)+(b-y)i
\]

```js
const c = new Complex(5, 7);

c.sub(2, new Complex(1, 3));

console.log(c.toString()); // "2+4*i"
```

### `mul(...c)`

Multiplies complex numbers using polar representation.

\[
c_1c_2=z_1z_2e^{i(\phi_1+\phi_2)}
\]

```js
const c = new Complex(2, 3);

c.mul(new Complex(1, 2));
```

The result is rounded to 8 decimal places.

### `div(...c)`

Divides complex numbers using polar representation.

\[
\frac{c_1}{c_2}
=
\frac{z_1}{z_2}e^{i(\phi_1-\phi_2)}
\]

```js
const c = new Complex(6, 8);

c.div(new Complex(2, 0));
```

The result is rounded to 8 decimal places.

### `modulo(...c)`

Computes the component-wise remainder of the real and imaginary parts.

```js
const c = new Complex(10, 15);

c.modulo(new Complex(3, 4));

console.log(c.toString()); // "1+3*i"
```

### `pow(...c)`

Raises a complex number to one or more real or complex exponents.

\[
c^w=e^{w\log(c)}
\]

```js
const c = new Complex(2, 3);

c.pow(2);
```

Complex exponents are also supported:

```js
const c = new Complex(2, 3);

c.pow(new Complex(1, 2));
```

### `nthr(n?)`

Calculates the nth root of a complex number.

\[
\sqrt[n]{c}=z^{1/n}e^{i\phi/n}
\]

| Parameter | Type | Default | Description |
|---|---|---|---|
| `n` | `number` | `2` | Root degree |

```js
const c = new Complex(3, 4);

const squareRoot = c.nthr(2);
const fourthRoot = c.nthr(4);
```

### `toString()`

Converts a complex number into a string.

```js
new Complex(3, 4).toString();  // "3+4*i"
new Complex(3, -4).toString(); // "3-4*i"
new Complex(0, 4).toString();  // "4*i"
new Complex(0, -4).toString();// "-4*i"
```

### `toFixed(n)`

Rounds the real and imaginary parts to a specified number of decimal places.

```js
const c = new Complex(3.14159265, 2.71828182);

c.toFixed(2);

console.log(c.toString()); // "3.14+2.72*i"
```

Mutates the original instance and returns `this`.

### `toPrecision(n)`

Rounds the real and imaginary parts to a specified number of significant digits.

```js
const c = new Complex(3.14159265, 2.71828182);

c.toPrecision(4);
```

Mutates the original instance and returns `this`.

### `clone()`

Creates an independent copy.

```js
const c1 = new Complex(3, 4);
const c2 = c1.clone();

c2.add(1);

console.log(c1.toString()); // "3+4*i"
console.log(c2.toString()); // "4+4*i"
```

### `isComplex()`

Identifies a complex number.

```js
const c = new Complex(3, 4);

console.log(c.isComplex()); // true
```

### `serialize()`

Serializes a complex number into a JSON string.

```js
const c = new Complex(3, 4);

const json = c.serialize();
```

Serialized structure:

```json
{
    "type": "complex",
    "data": {
        "a": 3,
        "b": 4
    }
}
```

### `Complex.deserialize(json)`

Restores a complex number from its serialized representation.

```js
const c1 = new Complex(3, 4);

const json = c1.serialize();
const c2 = Complex.deserialize(json);
```

Accepts either a JSON string or an object.

Returns a `Complex` instance for valid input, or a `TypeError` object for invalid input.

## Static Methods

Static arithmetic methods create a new complex number and do not mutate the supplied operands.

### `Complex.zero()`

Creates a zero complex number.

```js
const zero = Complex.zero();
```

### `Complex.fromPolar(z, phi)`

Creates a complex number from polar coordinates.

\[
a=z\cos(\phi),\qquad b=z\sin(\phi)
\]

| Parameter | Type | Description |
|---|---|---|
| `z` | `number` | Magnitude |
| `phi` | `number` | Phase angle in radians |

```js
const c = Complex.fromPolar(5, Math.PI / 4);
```

Cartesian components are rounded to 13 decimal places.

### `Complex.twiddle(K, N)`

Creates an FFT twiddle factor.

\[
W_N^K=e^{-2\pi iK/N}
\]

| Parameter | Type | Description |
|---|---|---|
| `K` | `number` | Frequency index |
| `N` | `number` | Transform size |

```js
const w = Complex.twiddle(1, 8);
```

### Static Arithmetic

| Method | Description |
|---|---|
| `Complex.add(a, ...c)` | Addition |
| `Complex.sub(a, ...c)` | Subtraction |
| `Complex.mul(a, ...c)` | Multiplication |
| `Complex.div(a, ...c)` | Division |
| `Complex.modulo(a, ...c)` | Component-wise modulo |
| `Complex.pow(a, ...c)` | Exponentiation |

```js
const a = new Complex(2, 3);
const b = new Complex(1, 2);

const sum = Complex.add(a, b);
const difference = Complex.sub(a, b);
const product = Complex.mul(a, b);
const quotient = Complex.div(a, b);
const power = Complex.pow(a, 2);
```

### `Complex.random`

Provides random complex number generators.

#### `Complex.random.int(a?, b?)`

Generates a complex number with random integer components.

```js
const c = Complex.random.int(0, 10);
```

#### `Complex.random.float(a?, b?)`

Generates a complex number with random floating-point components.

```js
const c = Complex.random.float(0, 1);
```

Both generators use `@zikojs/random`.

## Complex Factory

The `complex()` factory provides additional ways to create complex numbers.

### Single Values

```js
const c = complex(3, 4);

const copy = complex(c);

const polar = complex({
    z: 5,
    phi: Math.PI / 4
});
```

### Arrays

Combines two arrays into an array of complex numbers.

```js
const real = [1, 2, 3];
const imaginary = [4, 5, 6];

const values = complex(real, imaginary);
```

Result:

```js
[
    new Complex(1, 4),
    new Complex(2, 5),
    new Complex(3, 6)
]
```

Typed arrays are also supported:

```js
const real = new Float64Array([1, 2, 3]);
const imaginary = new Float64Array([4, 5, 6]);

const values = complex(real, imaginary);
```

### Matrices

Combines two matrices into a complex matrix.

```js
const real = new Matrix(/* ... */);
const imaginary = new Matrix(/* ... */);

const result = complex(real, imaginary);
```

Both matrices must have matching dimensions.

The resulting matrix uses the same constructor as the input matrix, with corresponding elements combined into complex numbers.

## Mapfun Compatibility

`Complex` implements the `__mapfun__` marker, making it recognizable by ZikoJS's `mapfun` system.

```js
const c = new Complex(3, 4);

console.log(c.__mapfun__); // true
```

This allows complex numbers to participate in Extended Array Programming operations and recursive transformations.

## API Reference

### Properties and Getters

| Member | Type | Description |
|---|---|---|
| `a` | `number` | Real part |
| `b` | `number` | Imaginary part |
| `z` | `number` | Magnitude |
| `phi` | `number` | Phase angle |
| `conj` | `Complex` | Complex conjugate |
| `inv` | `Complex` | Normalized conjugate |
| `expo` | `[number, number]` | Polar representation |
| `sqrt` | `Complex` | Square root |
| `cbrt` | `Complex` | Cube root |
| `log` | `Complex` | Magnitude-phase representation |
| `cos` | `Complex` | Complex cosine |
| `sin` | `Complex` | Complex sine |
| `tan` | `Complex` | Complex tangent |
| `__mapfun__` | `boolean` | Mapfun compatibility marker |
| `random` | `object` | Random generators |

### Instance Methods

| Method | Returns | Description |
|---|---|---|
| `isComplex()` | `true` | Identifies a complex number |
| `toString()` | `string` | String representation |
| `serialize()` | `string` | JSON serialization |
| `toFixed(n)` | `this` | Decimal rounding |
| `toPrecision(n)` | `this` | Significant-digit rounding |
| `clone()` | `Complex` | Creates a copy |
| `add(...c)` | `this` | Addition |
| `sub(...c)` | `this` | Subtraction |
| `mul(...c)` | `this` | Multiplication |
| `div(...c)` | `this` | Division |
| `modulo(...c)` | `this` | Component-wise modulo |
| `pow(...c)` | `this` | Exponentiation |
| `nthr(n?)` | `Complex` | nth root |

### Static Methods

| Method | Returns | Description |
|---|---|---|
| `zero()` | `Complex` | Creates zero |
| `fromPolar(z, phi)` | `Complex` | Creates from polar coordinates |
| `twiddle(K, N)` | `Complex` | Creates FFT twiddle factor |
| `add(a, ...c)` | `Complex` | Static addition |
| `sub(a, ...c)` | `Complex` | Static subtraction |
| `mul(a, ...c)` | `Complex` | Static multiplication |
| `div(a, ...c)` | `Complex` | Static division |
| `modulo(a, ...c)` | `Complex` | Static modulo |
| `pow(a, ...c)` | `Complex` | Static exponentiation |
| `deserialize(json)` | `Complex \| TypeError` | Deserializes a complex number |

## Notes

- Instance arithmetic methods mutate the current instance.
- Static arithmetic methods operate on a new instance.
- Real numbers are automatically converted into complex numbers during arithmetic.
- Phase angles are expressed in radians.
- `mul()` and `div()` round results to 8 decimal places.
- `fromPolar()` rounds Cartesian components to 13 decimal places.
- The factory supports regular arrays, typed arrays, and matrices.
