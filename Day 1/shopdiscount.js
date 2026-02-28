//shop discount question 

// 0 - 5000 ========>0% discount
// 5001 - 7000 ==========> 5% discount 
// 7001 - 9000 ============> 10% discount
//more than 9000===========>20% discount

let amount = 10000;
let dis = 0;

if(amount >=0 && amount <=5000){
    dis = 0
}else if(amount>5000 && amount <=7000){
    dis = 5
}else if(amount>7000 && amount <=9000){
    dis = 10
}else{
    dis=20
}

console.log(amount -(dis*amount/100));