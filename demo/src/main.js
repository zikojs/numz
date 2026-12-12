import { createFileBasedRouter } from "ziko/router";
// __Ziko__.__Config__.setDefault({
//     autoMount : true,
//     target : document.body
// })
const app = await createFileBasedRouter(
    {
        pages : import.meta.glob('./pages/**/*.js'),
        // wrapper : (component) => component.style({color : 'red'}),
        // base : '/docs'
    }
)

// import { percentile } from "numz/stats";
// // import { fft } from 'numz/signal'
// // import { Complex } from "ziko/complex";

// import { Console } from "@zikojs/console";
// __Ziko__.__Config__.setDefault({autoMount : true })

// Console.log(
//     `percentile([1,2,3,4,5,6,7,8,9,10] : `,
//     percentile([1,2,3,4,5,6,7,8,9,10], 50)
// )

// // console.log(fft1d([1, 2, 1, -1, 1.5]))

// // console.log(Complex)