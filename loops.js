let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]  


function addNUmbers(arr){
    sum = 0
 for(let x = 0; x < arr.length; x++){
      sum += arr[x]
 }
 return sum
}
console.log(addNUmbers(numbers))