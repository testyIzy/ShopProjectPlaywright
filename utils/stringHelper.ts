export class StringHelper{

    removeCurrency(expression:string):number{
        const firstNumber=expression.search(/\d/);
        const firstLetter=expression.search(/\p{L}/u);
        if (firstLetter===1){
            expression.slice(firstNumber-1)
        }else{
            expression.slice(0,-(expression.length-firstLetter))
        }
        const numericPrice = Number(expression.replace(',', '.').trim());
        return numericPrice

    }
}