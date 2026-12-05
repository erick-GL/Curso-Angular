function classDecorator<T extends { new ( ...arg:any[]): {} }>(
        constructor: T
) {
    return class extends constructor{
        newProperty = 'newProperty';
        hello = 'override';
    }
}

@classDecorator
export class SuperClass {
    public myProperty: string = 'Abc123';

    print() {
        console.log('Hola Mundo')
    }
}

console.log( SuperClass );

const myClass = new SuperClass();
console.log( myClass );

function registrar(clase: Function) {
    console.log("Se definió una clase:", clase.name);
}

@registrar
class Usuario {}
