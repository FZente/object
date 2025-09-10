import input from "./input.js";

const szemelyek = [{ nev: "", email: "" }];

const adat = await input("Kérek egy számot: ");
console.log(adat);

for (i = 0; i < adat; i++) {
  const szemely = await input("Kérek egy nevet: ");
  const email = await input("Kérek egy eamil címet: ");
  szemelyek.push(szemely, email);
}

console.log("A tanulók adatai: ");
console.log("Név: " + szemelyek.nev + " Email: " + szemelyek.email);
