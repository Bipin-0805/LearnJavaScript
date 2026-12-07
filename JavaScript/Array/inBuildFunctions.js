/*              
                Slice Function =>   This function is used to extract portion of an array.
                                    Slice() copies a portion of the array without modifying the original array.

                                    arr.slice( startIndex, endIndex);

                                    " The startIndex is included while endIndex is excluded "
    
*/

let arr = [10,20,30,40,50];
let fruits = ["Apple", "Mango", "Banana", "Pineapple", "Guvava", "Pomogranet", "Kiwi", "Lichi", "Strawberry", "CustardApple", "Chikoo", "DragonFruit", "WaterMelon", "MuskMelon", "Papaya", "Orange", "Grapes", "Cherry","Peach","Apricot","Avocado","BlackBerry","BlueBerry"]



function slicefun(){
    
   let result =  arr.slice(1,4);
    console.log(result);

}

/* Slice function in String is used to extract the substring */

function strDemo(){
    let str = "i love JS";
    
    console.log(str.split);
}


/*  SubString method => 


/* Check for the substring */

function checkSubString(){
    let str = "abcde"
    let subStr = "bcd"

    let result = str.substring()
}



