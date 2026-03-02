// Task 1
var arr1 = [5, 10, 15];
var sum = 0;
for (var i = 0; i < arr1.length; i++) {
    sum = sum + arr1[i];
}
console.log(sum);

// Task 2
var arr2 = [1, 4, 7, 8, 10];
var count = 0;
for (var i = 0; i < arr2.length; i++) {
    if (arr2[i] % 2 === 0) {
        count++;
    }
}
console.log(count);

// Task 3
var user = { name: "Ali", age: 22, city: "Alex" };
for (var k in user) {
    if (k !== "city") {
        console.log(user[k]);
    }
}

// Task 4
var arr4 = [3, 9, 1, 20, 7];
var max = arr4[0];
for (var i = 0; i < arr4.length; i++) {
    if (arr4[i] > max) {
        max = arr4[i];
    }
}
console.log(max);

// task 5
var arr5 = [1, 2, 3, 4];
var res = [];
for (var i = arr5.length - 1; i >= 0; i--) {
    res.push(arr5[i]);
}
console.log(res);

// Task 6
var data = { math: 80, english: 70, science: 90 };
var total = 0;
var num = 0;
for (var k in data) {
    total = total + data[k];
    num++;
}
console.log(total / num);

// Task 7
var list = [1, 2, 2, 3, 4, 4, 5];
var clean = [];
for (var i = 0; i < list.length; i++) {
    if (!clean.includes(list[i])) {
        clean.push(list[i]);
    }
}
console.log(clean);

// task 8
var arr8 = [10, 20, 30, 40];
var target = 30;
var i = 0;
while (i < arr8.length) {
    if (arr8[i] === target) {
        console.log("Found at index " + i);
        break;
    }
    i++;
}

// Task 9
var arr9 = [1, 2, 2, 3, 3, 3];
var counts = {};
for (var i = 0; i < arr9.length; i++) {
    var val = arr9[i];
    if (counts[val]) {
        counts[val]++;
    } else {
        counts[val] = 1;
    }
}
console.log(counts);

// task 10
var win = 5;
var guess;
do {
    guess = parseInt(prompt("Enter number:"));
    if (guess !== win) {
        console.log("Wrong");
    } else {
        console.log("Correct!");
    }
} while (guess !== win);