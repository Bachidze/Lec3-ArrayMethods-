// let arr = [1,2,3,4]

// let filteredarr = arr.filter((el) => el > 1 )
// console.log(filteredarr)

// function moreThanOne(arr){
//     let filteredarr = arr.filter((el) => el > 1 )
//     return filteredarr
// }

// console.log(moreThanOne([1,2,3,4]))


// let arr = [1,2,3,4]

// let filteredarr = arr.filter((el) => el < 4 )
// console.log(filteredarr)


// let arr = [1,2,3,4]

// let filteredarr = arr.filter((el) => el % 2 === 0 )
// console.log(filteredarr)


// let arr = [1,2,3,4]
// let newArr =[]
// for(let i = 0 ;i<arr.length;i++){
//     if(arr[i] % 2 === 0){
//         newArr.push(arr[i])
//     }
// }

// console.log(newArr)


// let arr = [1,2,3,4]

// let mappedArr = arr.map(el => el * el)

// console.log(mappedArr)

// let arr = [1,2,3,4,5,6]

// let filteredArr = arr.filter(el => el % 2 === 0).map(el => el * 2).join("#")

// console.log(filteredArr)


// let arr = [1,2,3,4]

// let findedElement = arr.find(el => el === 2)
// console.log(findedElement)

//  let arr = [1,2,3,4]

//  let findedElement = arr.findIndex(el => el === 2)

//  console.log(findedElement)


// let str = "girogi"
// let answer = ""
// str.split("").forEach(el => {
//     answer = el + answer
// })

// console.log(answer)

// let arr = [1,1,1,1,2,2,2,2]
//  let newArr = []
// arr.forEach(el => {
//     if(!newArr.includes(el)){
//         newArr.push(el)
//     }
// })

// console.log(newArr)


// let settedArr = [...new Set(arr)]
// console.log(settedArr)


// let boolean = true

// console.log(!boolean)


// let arr = [1,2,3,4]

// let some = arr.some(el => el > 2)
// console.log(some)

// let every = arr.every(el => el > 2)
// console.log(every)


// let age = 15

// if(age > 10 || age <15){
//     console.log(1)
// }else{
//     console.log(2)
// }


// let arr = [1,2,3,4,5]

// let sum = arr.reduce((tot,curr) => tot + curr ,0)

// console.log(sum)

// let arr = [
//     {
//         category:"iphone",
//         price:20000
//     },
//     {
//         category:"samsung",
//         price:2500
//     },
//     {
//         category:"nokia",
//         price:3000
//     },
//     {
//         category:"nokia",
//         price:20000
//     },
// ]

// let grouped = arr.reduce((tot,curr) => {
//     let price = curr.price
//     if(!tot[price]) tot[price] = []
//     tot[price].push(curr)
//     return tot
// },{})

// console.log(grouped)


// let arr = [1,2,3,4,5]

// let evens = arr.filter(el => el%2 ===0).reduce((tot,curr) =>tot + curr ,0)
// console.log(evens)


// let arr = [2,5,1,0,8,1.5]

// let sortedArr = arr.sort((a,b) => a-b)

// console.log(sortedArr)

// let arr = [1,2,3,[4,6,7,[10]]]

// let flattedArr = arr.flat(Infinity)
// console.log(flattedArr)



// 1.გააორმაგე თითოეული ელემენტი მასივში
// 2.ამოიღე ლუწი რიცხვები მასივიდან
// 3.მოცემული სტრინგების მასივიდან ამოიღე სტრინგები, რომლებსაც აქვთ 5-ზე მეტი სიმბოლო და გააერთიანე დარჩენილი სტრინგები ერთ სტრინგად # ნიშნით გამოყოფით
// 4.გაამრავლე ყველა ელემენტი მასივში 2-ზე და შემდეგ ამოიღე რიცხვები, რომლებიც იყოფა 3-ზე
// 5.დააბრუნე ყველა დადებითი რიცხვის ჯამი
// 6.მოცემული სტრინგების მასივიდან წაშალე თითოეული სტრინგის ბოლო სიმბოლო
// 7.შექმენი ფუნქცია, რომელიც დააბრუნებს ორ ყველაზე მცირე დადებით რიცხვზე ჯამს
// * მაგ: [19, 5, 42, 2, 77] → 7


// 1.გააორმაგე თითოეული ელემენტი მასივში

// let arr = [1,2,3,4,5]

// let arr2 = arr.map(el => el * 2)

// console.log(arr2)


// 2.ამოიღე ლუწი რიცხვები მასივიდან
// let arr = [1,2,3,4,5]

// let evens = arr.filter(el => el % 2 === 0)

// console.log(evens)

// 3.მოცემული სტრინგების მასივიდან ამოიღე სტრინგები,
//  რომლებსაც აქვთ 5-ზე მეტი სიმბოლო და გააერთიანე დარჩენილი სტრინგები ერთ სტრინგად # ნიშნით გამოყოფით

// let strArr = ["  nika","tornikee","giorgi","mariami"]

// let names = strArr.filter(el => el.trim().length > 5)

// console.log(names)


// 4.გაამრავლე ყველა ელემენტი მასივში 2-ზე და შემდეგ ამოიღე რიცხვები, რომლებიც იყოფა 3-ზე

// let arr = [1,2,3,4,5]

// let arr2 = arr.map(el => el * 2).filter(el => el % 3 === 0)

// console.log(arr2)


// 5.დააბრუნე ყველა დადებითი რიცხვის ჯამი

// let arr = [-1,1,2,-3,-4,10,11]
// let filteredArr = arr.filter(el => el > 0).reduce((tot,curr) => tot + curr,0)

// console.log(filteredArr)


// 6.მოცემული სტრინგების მასივიდან წაშალე თითოეული სტრინგის ბოლო სიმბოლო

//  let strArr = ["nika","tornikee","giorgi","mariami"]

//  let deleteLastChar = strArr.map(el => el.slice(0,-1))
//  console.log(deleteLastChar)


// 7.შექმენი ფუნქცია, რომელიც დააბრუნებს ორ ყველაზე მცირე დაბალი რიცხვზე ჯამს
// * მაგ: [19, 5, 42, 2, 77] → 7 



// let arr = [19, 5, 42, 2, 77]

// let sortedArr = arr.sort((a,b) => a-b).slice(0,2).reduce((tot,curr) => tot + curr,0)
// console.log(sortedArr)

console.log("shecvla")
























