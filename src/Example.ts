
function combine(a: string, b: string): string;
function combine(a: number, b: number): number;

function combine(a: string | number, b: string | number) {
  if (typeof a === 'string' && typeof b === 'string') {
    return a + " " + b;
  }
  else if (typeof a === 'number' && typeof b === 'number') {
    return a + b;
  }
  throw new Error("Parameters must be of the same type");
}


console.log(combine(10, 20));
console.log(combine('sai', 'putty'));



