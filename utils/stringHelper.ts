export class StringHelper{

    removeCurrency(expression:string):number{
        const firstNumber=expression.trim().search(/\d/);
        const firstLetter=expression.trim().search(/\D/);
        let numericPrice;
        if (firstLetter===0){
          numericPrice= Number( expression.slice(firstNumber).replace(',', '.').trim())
        }else{
            numericPrice=Number(expression.slice(0,-(expression.length-firstLetter)).replace(',', '.').trim())
        }
        return numericPrice

    }
}