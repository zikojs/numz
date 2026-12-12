import { percentile } from "numz/stats";
import { Notebook } from '@zikojs/notebook'

// import { Console } from "@zikojs/console";

export default function Page(){
    return Notebook({
        cells : [
            {
                code : `import { percentile, rms } from "numz/stats";
console.log(
    "percentile([1,2,3,4,5,6,7,8,9,10] : ",
    percentile([1,2,3,4,5,6,7,8,9,10], 50)
)
                `
            }
        ]
    })
}


