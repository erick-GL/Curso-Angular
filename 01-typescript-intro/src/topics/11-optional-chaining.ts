export interface Passanger {
    name: string;
    children?: string[];
}

const passanger1: Passanger = {
    name: 'Roberto',

}

const passanger2: Passanger = {
    name: 'Erick',
    children: ['Erick', 'Ek', 'Nerak'],
}

const printChildren = (passanger: Passanger): number => {
    // const howManyChildren = passanger.children!.length;
    const howManyChildren = passanger.children?.length || 0;

    console.log(passanger.name, howManyChildren);

    return howManyChildren;
}

printChildren(passanger1);

printChildren(passanger2);