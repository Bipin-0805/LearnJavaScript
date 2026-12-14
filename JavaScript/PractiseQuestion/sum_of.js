/* Sum of first N natural number i.e 1,2,3,..... */

//const prompt = require("prompt-sync")();

//const number = Number(prompt("Enter the number till sum is required : "));

//const sum = (number*(number+1))/2;

//console.log(`Sum of first n natural number is : ${sum}`)


/*
    start number = 1
    end number = 10

    sum = 1
            1+2 = 3
            3+4 = 7
            7+

            1   2   3   4   5   6   7   8   9   10
              3   5   7   9   11  13  15  17  19
                8   12  16  20  24  28  32  36
                  20  28  36  44  52  60   68
                    48  64  80  96  112 128
                     112 144 176 208 240
                       256 320 384 448
                        576 704 832
                         1280 1536
                            2816  
    
*/
let row =10;

while (row.length > 0) {
  console.log(row.join(" "));
  let nextRow = [];
  for (let i = 0; i < row.length - 1; i++) {
    nextRow.push(row[i] + row[i + 1]);
  }
  row = nextRow;
}
