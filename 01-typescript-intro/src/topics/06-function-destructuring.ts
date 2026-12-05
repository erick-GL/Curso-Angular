
export interface Product {
    description: string;
    price: number;

}

// const phone: Product = {
//     description: 'Nokia A1',
//     price: 150.00
// }

// const tablet: Product = {
//     description: 'iPad Air',
//     price: 250.00
// }

interface TaxCalculationOptions {
    tax: number;
    products: Product[];
}

// function taxCalculation(options: TaxCalculationOptions): [number, number] {
//     let total = 0;
//     options.products.forEach( producto =>{
//         total += producto.price;
//     });
//     return[total, total * options.tax];
// }

// function taxCalculation({tax, products}: TaxCalculationOptions): [number, number] {
//     let total = 0;
//     products.forEach( ({price}) =>{
//         total += price;
//     });
//     return[total, total * tax];
// }

export function taxCalculation(options: TaxCalculationOptions): [number, number] {
    const {tax, products} = options;
    let total = 0;
    products.forEach( ({price}) =>{
        total += price;
    });
    return[total, total * tax];
}
// const shoppingCart = [phone, tablet];
// const tax = 0.15;
// const [total, taxImport] = taxCalculation({
//     products: shoppingCart,
//     tax: tax
// });

// console.log('Total', total);
// console.log('Tax', taxImport);