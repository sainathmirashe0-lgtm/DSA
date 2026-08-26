// Q1

// let map = new Map();
// map.set("sai",20);
// map.set("om",23);
// map.set("vinay",25);
// console.log(map)

// Q2

// let map = new Map();
// map.set("sai",20);
// map.set("om",23);
// map.set("vinay",25);
// console.log(map.get("sais"))

// Q3
// let map = new Map();
// map.set("sai",20);
// map.set("om",23);
// map.set("vinay",25);
// console.log(map.has("sai"))

// Q4
// let map = new Map();
// map.set("sai",20);
// map.set("om",23);
// map.set("vinay",25);
// console.log(map.delete("om"))
// console.log(map)

// Q5
// let map = new Map();
// map.set("sai",20);
// map.set("om",23);
// map.set("vinay",25);
// map.clear()
// console.log(map)

// Q6

// let map = new Map();
// map.set("sai",20);
// map.set("om",23);
// map.set("vinay",25);

// console.log(map.size)

// Q7

// let map = new Map();
// map.set("sai",20);
// map.set("om",23);
// map.set("vinay",25);

// for(let [i,j] of map) {
//     console.log([i,j])
// }

// Q8

// let map = new Map();
// map.set("sai",20);
// map.set("om",23);
// map.set("vinay",25);

// map.forEach((i,j)=> {
//     console.log(i,j)
// })

// Q9 

// let map = new Map();
// map.set("sai",20);
// map.set("om",23);
// map.set("vinay",25);

// for(let i of map.keys()) {
//     console.log(i)
// }

// Q10

// let map = new Map();
// map.set("sai",20);
// map.set("om",23);
// map.set("vinay",25);

// for(let i of map.values()) {
//     console.log(i)
// }
// Q11

let map = new Map();
map.set("sai",20);
map.set("om",23);
map.set("vinay",25);

for(let [i,j]of map.entries()) {
    console.log(i,j)
}