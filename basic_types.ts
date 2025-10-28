// number
let name_var = 123;
name_var = 0xFA1243223424FAB;
name_var = 1.2;
console.log(name_var);

// booleano
let active: boolean = true

// string
let firstName = "Reberte"
let lastName = "Martins"
let fullName: string = `${firstName} ${lastName}`

// Enums
enum ROLES {
    MANAGER = 'Manager',
    ADMIN = 'Admin',
    CEO = 'CEO',
    CTO = 'CTO'
};

function setRole(role: ROLES): void {

}
setRole(ROLES.CEO);

// arrays
let names = ['Carlos', 'Eti', 'Reberte', true, 1]
let names1: string[] = ['Carlos', 'Eti']
let names2: Array<string> = ['Carlos', 'Eti']
let names3: Array<any> = ['Carlos', 'Eti', true, 1]
console.log(ROLES.ADMIN)