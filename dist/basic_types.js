"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// number
let name_var = 123;
name_var = 0xFA1243223424FAB;
name_var = 1.2;
console.log(name_var);
// booleano
let active = true;
// string
let firstName = "Reberte";
let lastName = "Martins";
let fullName = `${firstName} ${lastName}`;
// Enums
var ROLES;
(function (ROLES) {
    ROLES["MANAGER"] = "Manager";
    ROLES["ADMIN"] = "Admin";
    ROLES["CEO"] = "CEO";
    ROLES["CTO"] = "CTO";
})(ROLES || (ROLES = {}));
;
function setRole(role) {
}
setRole(ROLES.CEO);
// arrays
let names = ['Carlos', 'Eti', 'Reberte', true, 1];
let names1 = ['Carlos', 'Eti'];
let names2 = ['Carlos', 'Eti'];
let names3 = ['Carlos', 'Eti', true, 1];
console.log(ROLES.ADMIN);
//# sourceMappingURL=basic_types.js.map