// let x = 5;
// console.log(x);


// let const var

// var x = 5;
// console.log(x);

// var x = 7;
// console.log(x)

// if (true) {
//     let x = 5;
//     console.log(x)
// }

// console.log(x)

// if (true) {
//     var x = 5;
//     console.log(x)
// }

// console.log(x)

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// let const

// let x = 5;
// console.log(x);

// x = 7;
// console.log(first)

// let x;
// console.log(x);

// x = 5;
// console.log(x);

// const

// const PI = 3.14;
// console.log(PI);

// const THEME_LIGHT = "#fff";
// const THEME_DARK = "#fff";

// const PI = 3.14;
// console.log(PI);

// PI = 3;

// const PI;


//----------------------------------------------------------------------------------------------------------------------------------

// let x = 5;
// let x = 7;

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// number
// bigint
// string
// boolean
// null
// undefined
// object - object|array|function


//----------------------------------------------------------------------------------------------------------------------------------

// number

// 2^53-1
// диапазон number от -9_007_199_254_740_992 до 9_007_199_254_740_992

// let x1 = 5; 
// let x2 = 5.45;

//----------------------------------------------------------------------------------------------------------------------------------

// bigint

// let x = 10n;
// console.log(x);

// let x1 = 5;
// let x2 = 0.45;

// console.log(999999999999999);
// // console.log(9999999999999999);
// // console.log(9999999999999999n);

//----------------------------------------------------------------------------------------------------------------------------------

// string

// let str1 = "Hello world";
// let str2 = 'Hello world';
// let str3 = `Hello world ${2 + 2}`;

// console.log(str1);
// console.log(str2);
// console.log(str3);

// let name = "Artem";
// let age = 20;

// // console.log(`hello, my name is ${name}, I'm ${age}`);

// // alert("Hello", "world");


// \
// \n 
// \t


// console.log("Hello \" world");

// console.log("Hello \n world");
// console.log("Hello \nworld");

// console.log("Hello \tworld");



// console.log("5");
// console.log("5.45");

// let x1 = "5";
// let x2 = "5.45";
// let x3 = 5.45;

// console.log(x1);
// console.log(x2);
// console.log(x3);


// let str1 = "";
// let str2 = " ";
// let str3 = "s";
// let str4 = "hi";
// let str5 = "hello";
// let str6 = "hello world";

// let fullName = "Artem Dumchykov";
// let address1 = "Kharkiv,Ukraine";
// let address2 = "Kharkiv/Ukraine";

// let date1 = "dd.mm.yyyy";
// let date2 = "mm.dd.yyyy";
// let date3 = "yyyy.mm.dd";

// let phoneNumber = "+380-(xx)-xxx-xx-xx";

//----------------------------------------------------------------------------------------------------------------------------------

// boolean

// let isCar = true;
// let isLight = false; 


// let age = 20;

// let messsage;

// if (age >= 18) {
//     messsage = "success";
//     // console.log("success");
// } else {
//     messsage = "deniend";
//     // console.log("deniend");
// }

// console.log(messsage);



// let age = 17;

// let messsage = "deniend";

// if (age >= 18) {
//     messsage = "success";
// } 

// console.log(messsage);


//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------



// null vs undefined

// null

// null - тип данных, который может содержать только одно значение - null

// null - "ничего", "пусто" - обычно указывает на то, что значение не известно в данный момент, 
// но в какой-то момент в будущем переменная котоаря хранит значение null будет присвоено значение 

// !!!(это перменная должна быть создана с помощью ключевого слова let,  а не const иначе не сможем присвоить новое значение переменной)


// let car = null;
// console.log(car);

// car = "TOYOTA";
// console.log(car);

// const user = {
//     name: "Artem",
//     age: null,
// }



// undefined

// undefined - тип данных, который может содержать только одно значение - undefined
// undefined - указывает на то, что значение еще не было присвоено.

// ВАЖНО!!!
// Когда мы можем получить значение undefined:

// - при обращении к переменным, которым НЕ присвоилось значение
// - при обращении к НЕсуществующему свойству обькта или элемента массива или символа строки
// - при отсутвсвии НЕ явного возращаемого значения в функции и параметрам функции, которые НЕ были переданы
// - при испоьзовании 'use strict' глобальный обьект this будет undefined

// порядка 11+ вариантов когда можем получить undefined

// let x1;
// let x2 = undefined;

// console.log(x1);
// console.log(x2);

// let name = "Artem";
// console.log(name)
// console.log(name[0]);
// console.log(name[1]);
// console.log(name[2]);
// console.log(name[3]);
// console.log(name[4]);

// console.log(name[7]); // undefined

// let fruits = ['apple', 'banana', 'orange', 'kivi', 'lemone'];
// console.log(fruits)
// console.log(fruits[0]);
// console.log(fruits[1]);
// console.log(fruits[2]);
// console.log(fruits[3]);
// console.log(fruits[4]);

// console.log(fruits[7]);  // undefined
// console.log(fruits[11]); // undefined


// let user = {
//     name: "Artem",
//     age: 20,
// }

// console.log(user);

// console.log(user.name);
// console.log(user.age); 
// console.log(user.address); // undefined

// let user = {
//     // key: value
//     name: "Artem",
//     age: 20,
//     address: {
//         city: "Kharkiv",
//         country: "Ukraine"
//     }
// }

// console.log(user);
// // console.log(user.name);
// // console.log(user.age);

// console.log(user.address);
// console.log(user.address.city);
// console.log(user.address.country);
// console.log(user.address.street); // undefined

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// object 

//  - object
//  - array
//  - function


// object

// let user = {
//     // key: value
//     name: "Artem",
//     age: 20,
//     address: {
//         city: "Kharkiv",
//         country: "Ukraine"
//     },
//     skills: ["html", "css", "js", "react"]
// }

// // console.log(user);
// // // console.log(user.name);
// // // console.log(user.age);

// // console.log(user.address);
// // console.log(user.address.city);
// // console.log(user.address.country);
// // console.log(user.address.street); // undefined


// console.log(user.skills);
// console.log(user.skills[0]);
// console.log(user.skills[1]);
// console.log(user.skills[2]);
// console.log(user.skills[3]);

// console.log(user.skills[7]); // undefined


// array
// let arr = [];
// let arr1 = [1,2,3,4,5];
// let arr2 = [true, false, true, true];
// let arr3 = ['apple', 'banana', 'orange', 'kivi', 'lemone'];
// let arr4 = ['London', 'Paris', 'Berlin', 'Rome'];

// let arr5 = [1,2,3,4,5, "Hello", "World", true, false, null, undefined, {name: "Artem", age: 20}, [777,999,1111]]

// console.log(arr5)


// let fruits = ['apple', 'banana', 'orange', 'kivi', 'lemone'];
// console.log(fruits)
// console.log(fruits[0]); // "apple"
// console.log(fruits[1]); // "banana"
// console.log(fruits[2]); // "orange"
// console.log(fruits[3]); // "kivi"
// console.log(fruits[4]); // "lemone"

// console.log(fruits[5]); // undefined


//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------


// let arr = [111,222,333];

// arr[7] = 777;

// console.log(arr);

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// Number
//  Infinity isFinite(value)

// NaN - Not a Number - isNaN(value) Number.isNaN(value);

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------


// typeof

// typeof value


// console.log(typeof 5);    // 'number'
// console.log(typeof 5.45); // 'number'

// console.log(typeof ""); // string
// console.log(typeof " "); // string
// console.log(typeof "s"); // string
// console.log(typeof "hello world"); // string
// console.log(typeof "hello world"); // string

// console.log(typeof true); // "boolean"
// console.log(typeof false); // "boolean"

// console.log(typeof null);      // "object"
// console.log(typeof undefined); // "undefined"

// console.log(typeof {});              // "object"
// console.log(typeof {name: "Artem"}); // "object"

// console.log(typeof []);          // "object"
// console.log(typeof [1]);         // "object"
// console.log(typeof [1,2,3,4,5]); // "object" 


// isFinite
// isNaN


// let x = "Artem";
// let y = 5;

// console.log(x - y); // NaN Not a Number
// console.log(x * y); // NaN Not a Number
// console.log(x / y); // NaN Not a Number

// let x = "Artem";
// let y = 5;


// let sub = x - y;


// console.log(isNaN("Artem")); // "Artem" => NaN

// console.log(isNaN("5")); // "5" => 5
// console.log(isNaN("5.45"));

// console.log(Number.isNaN("Artem"));
// console.log(Number.isNaN("Artem" / 0));
// console.log(Number.isNaN(NaN));

// console.log(Number.isNaN(5));

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// console.log(typeof operand);



// let name = "Artem";
// let age = 20;
// let isCar = false;
// let car = null;

// console.log(typeof name);  // "number"
// console.log(typeof age);   // "number"
// console.log(typeof isCar); // "boolean"
// console.log(typeof car);   // "object"

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// alert prompt confirm


// alert("Hello world1");
// alert("Hello world2");
// //  Alert("Hello world3");
// alert("Hello world4");

// alert("Hello", "world");
// console.log("Hello", "world");


// function sum(x, y) {
//     return x + y
// }

// let result = sum(5,4);
// console.log(result)

// function greetingMsg(name) {
//     return "Wellcome " + name
// }

// let result = greetingMsg("Artem");
// console.log(result)


// let result = alert("Wellcome Artem"); // undefined
// console.log(result)


// ВАЖНО!!!
// Когда мы можем получить значение undefined:

// - при обращении к переменным, которым НЕ присвоилось значение
// - при обращении к НЕсуществующему свойству обькта или элемента массива или символа строки
// - при отсутвсвии НЕ явного возращаемого значения в функции и параметрам функции, которые НЕ были переданы
// - при испоьзовании 'use strict' глобальный обьект this будет undefined

// порядка 11+ вариантов когда можем получить undefined

//----------------------------------------------------------------------------------------------------------------------------------

// confirm 

// let isAge = confirm("Are u 18 y.o.");
// console.log(isAge);


//----------------------------------------------------------------------------------------------------------------------------------


// prompt

// let name = prompt("Please, write your name");
// console.log(name);

// let email = prompt("Please, write your email", "test@example.com");
// console.log(email);


//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------


// let x = prompt("Please enter X number");
// let y = prompt("Please enter Y number");

// let x = "5";
// let y = "7";

// let sum = x + y;
// let sub = x - y;
// let muv = x * y;
// let div = x / y;

// console.log("sum:", sum);
// console.log("sub:", sub);
// console.log("muv:", muv);
// console.log("div:", div);




// +value
// Number(value)


// let num = "5.45";

// console.log(+num);        // 5.45
// console.log(Number(num)); // 5.45

// console.log(typeof +num);        // "number"
// console.log(typeof Number(num)); // "number"



// let num = "Artem";

// console.log(+num);        // NaN
// console.log(Number(num)); // NaN

// console.log(typeof +num);        // "number"
// console.log(typeof Number(num)); // "number"



// let x = +prompt("Please enter X number");
// let y = Number(prompt("Please enter Y number"));

// // let x = "5";
// // let y = "7";

// console.log(x, typeof x)
// console.log(y, typeof y)


// let sum = x + y;
// let sub = x - y;
// let muv = x * y;
// let div = x / y;

// console.log("sum:", sum);
// console.log("sub:", sub);
// console.log("muv:", muv);
// console.log("div:", div);



// let x = prompt("Please enter X number");
// let y = prompt("Please enter Y number");

// // let x = "5";
// // let y = "7";

// console.log(x, typeof x);
// console.log(y, typeof y);

// let num1 = +x;
// let num2 = Number(y);

// console.log(num1, typeof num1);
// console.log(num2, typeof num2);

// let sum = num1 + num2;
// let sub = num1 - num2;
// let muv = num1 * num2;
// let div = num1 / num2;

// console.log("sum:", sum);
// console.log("sub:", sub);
// console.log("muv:", muv);
// console.log("div:", div);

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// +value
// Number()


// console.log(+null); // nulll => 0

// console.log(+"");   // "" => 0
// console.log(+" ");  // " " => "" => 0
// console.log(+"  "); // nulll => 0

// console.log(+"5")
// console.log(+"5.45")

// console.log(+"a");           // NaN 
// console.log(+"hi");          // NaN 
// console.log(+"hello");       // NaN 
// console.log(+"hello world"); // NaN 


//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// let str1 = "Hello";
// let str2 = "World";

// let str3 = str1 + str2;
// console.log(str3); // "HelloWorld"

// let str4 = str1 + " " + str2; // "Hello" + " " => "Hello " => "Hello " + "world" => "hello world"
// console.log(str4); // "HelloWorld"


// let name = "Artem";
// let age = 20;

// let info = "My name is" + name + ". I'am" + age + "y.o.";
// console.log(info);

// let info2 = "My name is " + name + ". I'am " + age + " y.o.";
// console.log(info2)


// let x = 5;
// let y = 7;

// let sum = x + y;
// let sub = x - y;
// let muv = x * y;
// let div = x / y;

// // Result: 5 + 7 = 12
// // Result: 5 - 7 = -2
// // Result: 5 * 7 = 35
// // Result: 5 / 7 = 0.7;


// console.log("Result:" + x + "+" + y + "=" + sum);
// console.log("Result:" + x + "-" + y + "=" + sub);
// console.log("Result:" + x + "*" + y + "=" + muv);
// console.log("Result:" + x + "/" + y + "=" + div);

// console.log("Result: " + x + " + " + y + " = " + sum);
// console.log("Result: " + x + " - " + y + " = " + sub);
// console.log("Result: " + x + " * " + y + " = " + muv);
// console.log("Result: " + x + " / " + y + " = " + div);


// // alert("Result: " + x + " + " + y + " = " + sum);
// // 


// let total = 210;
// let discountPercent = 0.15;                   // 15% скидка
// let discountAmount = total * discountPercent; // подсчет скидки
// let totalPrice = total - discountAmount;      // общая сумма с вычетом скидки
// let discountDisplay = discountPercent * 100;

// // total: 210.00$, discount: 15% - 31.50$, totalPrice: 178.50$

// // конкатенация
// // let message1 = "total: " + total + "$" + ", discount: " + (discountPercent * 100) + "% - " + discountAmount + "$" + ", totalPrice: " + totalPrice + "$";
// // let message1 = "total: " + total + "$" + ", discount: " + discountPercent + "% - " + discountAmount + "$" + ", totalPrice: " + totalPrice + "$";
// let message1 = "total: " + total + "$" + ", \ndiscount: " +  discountDisplay + "% - " + discountAmount + "$" + ", totalPrice: " + totalPrice + "$";
// // let message1 = "total: " + total.toFixed(2) + "$" + ", discount: " + (discountPercent * 100) + "% - " + discountAmount.toFixed(2) + "$" + ", totalPrice: " + totalPrice.toFixed(2) + "$";
// console.log(message1);
// // alert(message1);


//----------------------------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------------------------- 


// Conversion - Преобразование Типов

// Преобразование - это преобразование значение одного типа данных в значение другого типа данных
// по определенным правилам

// Преобразование типов - преобразование значения одного типа в значение другого типа
// Преобразование может выполняться через вызов специальных фуркций или автоматически

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------


// Number() Boolean() String()

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// Number() 

// number + string

// При сложении значения которое типа string и number (любой тип), значение типа number преобразовывается в строку, после чего выполняется конкатенация

// ВАЖНО!!!
// Операция сложения выполняется, только если ни один из операндов не является строкой. 


// console.log(10  + "2");  // "102" 10 => String(10) => "10" => "10" + "2" => "102"
// console.log("10" + "2"); // "102"

// console.log(10  - "2");  // 8 "2" => Number("2") => 2 => 10 - 2
// console.log("10" - "2"); // 8 "10" => "Number("10")" => 10 => "2" => Number("2") => 2 => 10 - 2


// console.log(10  + +"2");   // 8
// console.log(+"10" + +"2"); // 8

// console.log(10  + Number("2"));          // 8
// console.log(Number("10") + Number("2")); // 8


// let x = "5";
// let y = "7";

// let sum1 = +x + Number(y);
// let sum2 = +x + +y;
// let sum3 = Number(x) + Number(y);



// let x = "Artem";

// console.log(+x);
// console.log(Number(x));


// console.log(Number("   5   "));
// console.log(Number("   00000500000   "));

// console.log(Number("   000005.00000   "));
// console.log(Number("   000005.000001   "));


// console.log(Number("   00000 5.0 00001   ")); // NaN
// console.log(Number("   000005.0 00001   "));  // NaN

// console.log(Number()); // 0

// console.log(Number(5));    // 5
// console.log(Number(5.45)); // 5.45

// console.log(Number("")); // "" => 0
// console.log(Number(" ")); // " " => 0
// console.log(Number("   ")); // "   " => 0

// console.log(Number("s"));           // NaN
// console.log(Number("hi"));          // NaN
// console.log(Number("hello"));       // NaN
// console.log(Number("hello world")); // NaN



// console.log(parseInt('5px'));
// console.log(parseFloat('5.5px'));

// console.log(parseFloat('f5px'));

// console.log(Number(null));      // null => 0
// console.log(Number(undefined)); // undefined => NaN

// console.log(Number({}));                       // NaN
// console.log(Number({name: "Artem"}));          // NaN
// console.log(Number({name: "Artem", age: 20})); // NaN


// console.log(Number([])); // 0 [] => "" => 0
// console.log(Number([777])); // 777 [777] => "777" => 777
// console.log(Number([777, 999])); // NaN [777, 999] => "777,999" => NaN



// alert([1,2,3,4])

// console.log(String([1,2,3,4,5])); // "1,2,3,4,5"

// console.log(String({})); // "[object Object]"



//----------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------

// Template Literal/ шаблонные строки

// использование шаблонных строк (template literal)

// Для создания шаблонной строки используются обратные кавычки (`) вместо одинарных (') или двойных (")

// в шаблонную строку можно внедрить JavaScript значение с помощью ${значение}

//----------------------------------------------------------------------------------------------------------------------------------


// let name = "Artem";
// let age = 20;



// let info = "My name is" + name + ". I'am" + age + "y.o.";
// let info2 = "My name is " + name + ". I'am " + age + " y.o.";
// let info3 = `My name is ${name}. I'm ${age} y.o`

// console.log(info)
// console.log(info2)
// console.log(info3)



// let x = 5;
// let y = 7;

// let sum = x + y;
// let sub = x - y;
// let muv = x * y;
// let div = x / y;

// // Result: 5 + 7 = 12
// // Result: 5 - 7 = -2
// // Result: 5 * 7 = 35
// // Result: 5 / 7 = 0.7;


// // console.log("Result: " + x + " + " + y + " = " + sum);
// // console.log("Result: " + x + " - " + y + " = " + sub);
// // console.log("Result: " + x + " * " + y + " = " + muv);
// // console.log("Result: " + x + " / " + y + " = " + div);


// console.log("Result: " + x + " + " + y + " = " + x + y);
// console.log("Result: " + x + " + " + y + " = " + (x + y));

// console.log(`Result: ${x} + ${y} = ${x + y}`);
// console.log(`Result: ${x} + ${y} = ${sum}`);


//----------------------------------------------------------------------------------------------------------------------------------

// function greeting1(name) {
//     return "Welcome " + name
// }

// function greeting2(name) {
//     return `Welcome ${name}`
// }


// console.log(greeting1("Artem"));
// console.log(greeting2("Artem"));

//----------------------------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------------------------- 


// Number()
// Boolean()
// String()


//----------------------------------------------------------------------------------------------------------------------------------


// Boolean()

// При преобразовании NULL, UNDERFINED, 0, "" - пустой строки или значения NaN - результат false
// Все остальные значения - результат true



// console.log(Boolean()); // false


// console.log( Boolean(null) );      // false
// console.log( Boolean(undefined) ); // false  
// console.log( Boolean(0) );         // false  
// console.log( Boolean("") );        // false
// console.log( Boolean(NaN) );       // false



// console.log(Boolean(1)); // true
// console.log(Boolean(2)); // true
// console.log(Boolean(3)); // true
// console.log(Boolean(4)); // true

// console.log(Boolean(0)); // fasle

// console.log(Boolean(-1)); // true
// console.log(Boolean(-2)); // true
// console.log(Boolean(-3)); // true
// console.log(Boolean(-4)); // true


// console.log(Boolean(""));  // false

// console.log(Boolean("0")); // true
// console.log(Boolean(" ")); // true

// console.log(Boolean("a"));              // true
// console.log(Boolean("hi"));             // true
// console.log(Boolean("hello"));          // true
// console.log(Boolean("hello world"));    // true
// console.log(Boolean("hello world!!!")); // true


// console.log(Boolean(true));  // true
// console.log(Boolean(false)); // false


// console.log(Boolean(null)); // false
// console.log(Boolean(undefined)); // false


// console.log(Boolean({}));
// console.log(Boolean({name: "artem"}));

// console.log(Boolean([]))
// console.log(Boolean([777]))
// console.log(Boolean([777, 888, 999]))


//----------------------------------------------------------------------------------------------------------------------------------


// String()


// console.log(String()); // ""


// console.log(String(""));      // ""
// console.log(String("Hello")); // "Hello"

// console.log(String(5)); // "5"
// console.log(String(5.45)); // "5.45"
// console.log(String(999999999999999n)); // "999999999999999"

// console.log(String(true));  // "true"
// console.log(String(false)); // "false"

// console.log(String(null));  // "null"
// console.log(String(undefined)); // "undefined"


// console.log(String({}));               // "[object Object]"
// console.log(String({ name: "Artem"})); // "[object Object]"

// console.log(String([])); // [] => ""
// console.log(String([777])); // [777] => "777"
// console.log(String([777, 888, 999])); // [777, 888, 999] => "777,888,999"

// alert(`[${[777, 888, 999]}]`);


//  console.log(String([true, false])); // [777, 888, 999] => "true,false"
//  console.log(String([null, undefined])); // [null, undefined] => ","


// console.log(String([1,2,3,4,5, {}, {name: "Artem"}]))

// console.log(String([1,2,3,4,5, [777, [888,[999, 1111]]]])); // "1,2,3,4,5,777,888,999,1111"


//----------------------------------------------------------------------------------------------------------------------------------

// Number()
// Boolean()
// String()



// Number(value)
// +value

// console.log(Number("5"));
// console.log(+"5");


// Boolean(value)
// !!value

// console.log(!5);  // false !5 => !true => false
// console.log(!!5); // true !!5 => !!true => !false => true

// console.log(Boolean(5));
// console.log(!!5);


// String(value)
// value + ""

// value.tostring()
// (value).tostring()
// value..tostring()


// console.log(String(5));
// console.log(5 + "");
// // console.log(5..toString());
// console.log((5).toString());

// let x = 5;
// console.log(x + "");
// console.log(x.toString());
// console.log(String(x));

// let car = null;
// // console.log(car.toString());

// console.log(String(car));
// // console.log(car + "");


//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// let str = "Hello world";
// console.log(str);
// console.log(typeof str); // "string"

//----------------------------------------------------------------------------------------------------------------------------------

// let str = "Hello world";
// console.log(str);

// console.log(str.length);
// // console.log(str.length() );

//----------------------------------------------------------------------------------------------------------------------------------

// let str = "Hello world";
// console.log(str);

// // console.log(str.length);


// // console.log(str[index]);

// console.log(str[0]);
// console.log(str[1]);
// console.log(str[2]);
// console.log(str[3]);
// console.log(str[4]);
// console.log(str[5]);
// console.log(str[7]);
// console.log(str[10]);

// console.log(str[11]); // undefined
// console.log(str[14]); // undefined

//----------------------------------------------------------------------------------------------------------------------------------

// let str = "Hello world";
// console.log(str);

// // console.log(str.length);
// console.log(str[2 + 2]); // str[4]
// console.log(str[2 - 2]); // str[0]
// console.log(str[2 * 2]); // str[4]
// console.log(str[2 / 2]); // str[1]


// console.log(str[2 - 5]);  // error str[-3]
// console.log(str[10 * 2]); // error str[20]
// console.log(str[10 / 3]); // error str[3.3333333333333335]

//----------------------------------------------------------------------------------------------------------------------------------

// let str = "Hello";

// console.log(str);
// console.log(str[0]);

// // console.log(str[4]);

// console.log(str.length); // 5

// console.log(str[str.length]); // str[5]
// console.log(str[str.length - 1]); // str[5 - 1] => str[4]
// console.log(str[str.length - 2]); // str[5 - 2] => str[3]
// console.log(str[str.length - 3]); // str[5 - 3] => str[2]

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// let arr = [1, 2, 3, 4, 5];
// console.log(arr);

// arr[2] = 777;
// console.log(arr);


//----------------------------------------------------------------------------------------------------------------------------------

// let str = "hello"; // "Hello" h => H => H + ello => Hello
// console.log(str)


// str[0] = "H";
// console.log(str);

// // console.log(Object.getOwnPropertyDescriptors(str));

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------


// let str = "hello";
// console.log(str);

// let newStr = "H" + "ello";
// console.log(newStr);

// let newStr2 = str[0] + "ello"; // "h" + "ello"
// console.log(newStr2);

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// toLowerCase()
// toUpperCase()


// let str = "HellO WorlD!!!";
// console.log(str);

// str.toLowerCase();

// console.log(str);


// let newStrLower = str.toLowerCase();
// console.log(newStrLower);

// console.log(str)


// let str = "HellO WorlD!!!";
// console.log(str);


// console.log(str.toLowerCase());
// console.log(str.toUpperCase());


// console.log(str);

//----------------------------------------------------------------------------------------------------------------------------------

// let str = "hello";
// console.log(str);

// let newStr = "H" + "ello";
// console.log(newStr);

// let newStr2 = str[0] + "ello"; // "h" + "ello"
// console.log(newStr2);

// let newStr3 = str[0].toUpperCase() + "ello"; // "h".toUppercase() => "H" + "ello"
// console.log(newStr3);

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------


// charAt(index)


// let str = "Hello";

// console.log(str);
// console.log(str[0]); // "H"
// console.log(str[1]); // "e"
// console.log(str[2]); // "l"
// console.log(str[3]); // "l"
// console.log(str[4]); // "o"

// console.log(str[5]); /// udnefined



// let str = "Hello";

// console.log(str);

// console.log(str.charAt(0)); // "H"
// console.log(str.charAt(1)); // "e"
// console.log(str.charAt(2)); // "l"
// console.log(str.charAt(3)); // "l"
// console.log(str.charAt(4)); // "o"

// console.log(str.charAt(14)); // ""
// console.log(str.charAt(-1)); // ""

//----------------------------------------------------------------------------------------------------------------------------------

// indexOf(value)
// lastindexOf(value)


// let str = "Hello";
// console.log(str);

// console.log(str.indexOf("l"));  // 2
// console.log(str.indexOf("lo")); // 3
// console.log(str.indexOf("Hi")); // -1

// console.log(str.indexOf("l"));     // 2
// console.log(str.lastIndexOf("l")); // 3



// indexOf(value, index);
// lastindexOf(value, index);

// let str = "Hello World";
// console.log(str);

// console.log(str.indexOf("l"));
// console.log(str.indexOf("l", 3));
// console.log(str.indexOf("l", 5));
// console.log(str.indexOf("l", 7));
// console.log(str.indexOf("l", 10)); // - 1


// console.log(str.lastIndexOf("l", 3));
// console.log(str.lastIndexOf("l", 5));
// console.log(str.lastIndexOf("l", 7));
// console.log(str.lastIndexOf("l", 1)); // -1
// console.log(str.lastIndexOf("l", 2)); // 2


// let str = "Hello World";
// console.log(str);

// console.log("key=value;key2=value2")


// let str2 = "key=value;key2=value2;key3=value3";

// console.log(str2.indexOf("key2")); // 10
// console.log(str2.indexOf("KEY2")); // -1
// console.log(str2.indexOf("KEY2".toLowerCase())); // -1
// console.log(str2.indexOf("key2")); // -1


// let str = "Hello World";
// console.log(str);

// console.log(str.indexOf("World")); // 6
// console.log(str.indexOf("world")); //-1



// let str = "Hello World";
// console.log(str);

// console.log(str.indexOf("o", -1)); // str.indexOf("o", 0)

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------


// includes
// includes(value)


// let str = "Hello World";
// console.log(str);

// console.log(str.includes("l")); // true
// console.log(str.includes("o")); // true

// console.log(str.includes("O")); // false

// console.log(str.includes("Wo"));

// console.log(str.includes("World")); // true
// console.log(str.includes("world")); // false




// let str = "Hello World";
// console.log(str);

// // console.log(str.includes("o")); // true
// // console.log(str.includes("o", 5)); // true
// // console.log(str.includes("o", 7)); // true
// // console.log(str.includes("o", 9)); // false

// console.log(str.includes("o", -7)); // true  str.includes("o", 0)
// console.log(str.includes("o", -6)); // true  str.includes("o", 0)
// console.log(str.includes("o", -5)); // true  str.includes("o", 0)

//----------------------------------------------------------------------------------------------------------------------------------

// split


// let str = "hello, world";

// console.log(str)
// console.log(str.split()); // ['hello world']
// console.log(str.split("")); // (11) ['h', 'e', 'l', 'l', 'o', ' ', 'w', 'o', 'r', 'l', 'd']
// console.log(str.split(" "));
// console.log(str.split(",")); // ['hello world']
// console.log(str.split(", ")); // ['hello world']


// let address = prompt("Enter your address 'City/Country'");
// console.log(address)
// console.log(address.split("/"));

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// slice


// let str = "hello world the world";

// console.log(str)
// console.log(str.slice()); // "hello world the world"

// // slice(startIndex)
// console.log(str.slice(1)); // ello world the world
// console.log(str.slice(2)); // "llo world the world"
// console.log(str.slice(4)); // "o world the world"
// console.log(str.slice(5)); // " world the world"


// // slice(startIndex, endIndex)
// console.log(str.slice(2, 7)); // llo w

// // slice(startIndex, endIndex + 1)
// console.log(str.slice(2, 7 + 1)); // llo w

// let start = 2;
// let end = 7;

// console.log(str.slice(start, end));
// console.log(str.slice(start, end + 1));


// // slice(-startIndex)
// let str = "hello world the world";

// console.log(str)
// console.log(str.slice(-1)); // "d"
// console.log(str.slice(-4)); // "orld"
// console.log(str.slice(-11)); // "d the world"

// slice(-startIndex, -endIndex)
// let str = "hello";

// console.log(str)
// // console.log(str.slice(-11, -2)); // d the wor
// console.log(str.slice(-4, -2)); //  el
// console.log(str.slice(-4, -1)); //  ell


// let str = "hello";

// // console.log(str)
// console.log(str.slice(-2, -11));

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------


// concat()

// let str1 = "Hello"
// let str2 = "World";

// let str3 = str1 + " " + str2;
// console.log(str3);

// let str4 = str1.concat(str2);
// console.log(str4);


// console.log(str1.concat(str2, str1, str2))
// console.log(str1.concat(" ", str2, " ", str1, " ", str2)); // "Hello World Hello World"



// console.log("Hello world".concat(444, 555, 777, {}, [111,222,333, null, undefined], null, undefined))

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// repeat()


// console.log("-".repeat(10)); // "----------"
// console.log("Hello".repeat(10)); // HelloHelloHelloHelloHelloHelloHelloHelloHelloHello

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// trim

// console.log("   Hello         world            ");
// console.log("   Hello         world            ".trim());

// trimStart()/trimEnd()

// console.log("   Hello         world            ");
// console.log("   Hello         world            ".trimStart()); // Hello         world    
// console.log("   Hello         world            ".trimEnd());   //    Hello         world


//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// charCodeat()


// console.log("A".charCodeAt()); // 65
// console.log("a".charCodeAt()); // 97


// console.log("Hello".charCodeAt()); // 72
// console.log("Hello".charCodeAt(4)); // 111


//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------


// at

// let str = "hello"

// console.log(str);

// console.log(str[0]);
// console.log(str[str.length - 1]);

// console.log(str.charAt(0));
// console.log(str.charAt(str.length - 1));

// console.log(
// str.at
// (0));
// // console.log(
// str.at
// (1));
// // console.log(
// str.at
// (2));
// // console.log(
// str.at
// (3));
// // console.log(
// str.at
// (4));

// // console.log(
// str.at
// (5)); // undefined

// // console.log(str[-1])
// // console.log(str.charAt(-1))

// // console.log(
// str.at
// (-1));
// // console.log(
// str.at
// (-2));
// // console.log(
// str.at
// (-3));
// // console.log(
// str.at
// (-4));
// // console.log(
// str.at
// (-5));


//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// let str = "hello!!!"; // "Hello";

// let newStr = str[0].toUpperCase() + str.slice(1); // "H" + "ello"
// console.log(newStr)

//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------

// https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/String


// substring
// substr

// padStart()/padEnd()

// replace()

// match
// matchAll 