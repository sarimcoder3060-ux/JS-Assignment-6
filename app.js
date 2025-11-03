//Chapter 17-20
/*
//Question1:
let pak = ["karachi","lahore","quetta"]
let ind = ["mumbai","delhi","kotkata"]
let countries = [pak,ind]

//Question2:
let arr = [[0,1,2],[1,0,1],[2,1,0],[3,2,1]]
console.log(arr)

//Question3:
for (let i = 0;i < 11;i++) {
   console.log(i)
}

//Question4:
var tableNum = 7;
var length = 25;
for (let i = 0; i <= length; i++) {
   console.log(tableNum," x ",i," = ",tableNum*i)
}

//Question5:
var fruits = ["apple", "banana", "mango", "orange",
"strawberry"]
for (let i = 0; i < 5; i++) {
    console.log(fruits[i])
}
for (let i = 0; i < 5; i++) {
    console.log("Element at index at",i,"is",fruits[i])
}

//Question6:
console.log("Counting")
for (let i = 0; i < 16; i++) {
    console.log(i)
}

console.log("Reverse counting")
for (let i = 10; i > 0; i--) {
    console.log(i)
}

console.log("Even")
for (let i = 0; i < 21; i+2) {
    console.log(i)
}

console.log("Odd")
for (let i = 1; i < 21; i+2) {
    console.log(i)
}

console.log("Series")
for (let i = 2; i < 20; i+2) {
    console.log(i,"k")
}
*/
//Question7:
flag = true;
let A = ["cake","apple pie","cookie","chips","patties"]
let userItem = "cake"
for (let i = 0; i < A.length; i++) {
    if (userItem == A[i]) {
        console.log(userItem,"is available at index",2,"in our bakery")
    }else {
        flag = false
    }
}
if (flag == false) {
    console.log(userItem," is not available")
}
/*
//Question8:
let Nums = [24, 53, 78, 91, 12];
let largest = Nums[0];

for (let i = 1; i < Nums.length; i++) {
  if (Nums[i] > largest) {
    largest = Nums[i];
  }
}

console.log("The largest number is: " + largest);

//Question9:
let nums = [24, 53, 78, 91, 12];
let smallest = nums[0]

for (let i = 1; i < nums.length; i++) {
    if(nums[i] < smallest) {
        smallest = nums[i]
    }
    
}
console.log("The smallest number is: ",smallest)

//Question10:
for (let i = 5; i < 101; i+5 ) {
    console.log(i)
}
*/ 