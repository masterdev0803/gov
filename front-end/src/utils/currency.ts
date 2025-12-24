export const getCurrencySymbol = (currency:string):string => {
    let symbol:string;
    switch(currency){
        case "usd":
            symbol = "$";
            break;
        default:
            symbol = "None"
            break;
    }
    return symbol
}