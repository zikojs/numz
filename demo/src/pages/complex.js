import { Notebook } from '@zikojs/notebook'
export default function Page(){
    return Notebook({
        cells : [
            {
                code : `import { complex, Complex } from "numz/complex";
const a = complex(1, 2)
const b = complex(1.5, 1.5)
const c = a.clone().add(b)
console.log({ a, b, c})
                `
            },
            {
                code : `
                // import { complex, Complex } from "numz/complex";
const a = complex(1, 2)
const b = complex(1.5, 1.5)
const c = a.clone().add(b)
console.log({ a, b, c})
                `
            },
        ]
    })
}


