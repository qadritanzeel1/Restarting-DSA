function isLeapyear(year){
  if(year%400===0 || (year%4===0 && year % 100 !==0)){
    return("leap year")
  }
  

  
  return "not a leap year"
  
}

console.log(isLeapyear(1900))