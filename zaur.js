// let massiv = [1, 2, 3, 4, 5, 6, 70, 80, 20, 11,];
// let maxsimum = Math.max(...massiv);
// console.log(maxsimum);


// let arr = [2, 3, -2, 0, -1];

// function printNegatives(i){

//     if(i < 0){
//         console.log(i);
//     }

// }

// arr.forEach(printNegatives);

// function printPositives(arr){

//     arr.forEach(a => { 

//         if(a > 0){
//             console.log(a);
//         }

//     })

// }

// printPositives([1, 3, -2, 7, -5, 9]);






let arr = [-5, 2, -8, 4, 7, -1];

let massiv= arr.map(a => {

    if(a < 0){
        return Math.abs(a); // mənfi ədədi müsbət edir
    }
    else{
        return a * 2; // müsbət ədədi 2 dəfə artırır
    }

})

console.log(massiv);



let arr = [10,2,45,6,9,78,36];

let count = 0;

for(let i = 0; i < arr.length; i++){
    if(arr[i] % 2 != 0){
        count++;
    }
}

console.log(count);



let arr = [10,2,45,6,9,78,36];

let cem = 0;

for(let i = 0; i < arr.length; i++){
    cem += arr[i];
}

console.log(cem);




let arr = ["Elcan", "Zaur", "Meherrem"];

let enUzun = arr[0];

for(let i = 0; i < arr.length; i++){
    if(arr[i].length > enUzun.length){
        enUzun = arr[i];
    }
}

console.log(enUzun);





let arr = ["anar", "kamal", "kenan"];

for(let i = 0; i < arr.length; i++){
    console.log(arr[i].toUpperCase());
}




let arr = ["anar", "kamal", "kenan"];

for(let i = 0; i < arr.length; i++){
    arr[i] = arr[i].toUpperCase();
}

console.log(arr);



let arr = [10,2,6,9];

// elementlerin kvadrati

for(let i = 0; i < arr.length; i++){
    arr[i] = arr[i] * arr[i];
}

console.log(arr);




let arr = [10,2,6,9];

// ikinci en boyuk ededi tap

arr.sort((a,b) => b - a);

console.log(arr[1]);





let arr = [10,2,45,6,9,78,36];

// ortalama qiymet

let cem = 0;

for(let i = 0; i < arr.length; i++){
    cem += arr[i];
}

let orta = cem / arr.length;

console.log(orta);






let arr = [10, 2, 45, 6, 9, 78, 36];

// Ortalama qiymeti tapmaq
let cem = 0;

for(let i = 0; i < arr.length; i++){
    cem += arr[i];
}

let ortalama = cem / arr.length;

console.log("Ortalama qiymet:", ortalama);



let arr = [1, 2, 3, 4, 5];

// Arrayi random qarışdırmaq
arr.sort(() => Math.random() - 0.5);

console.log(arr);


