import input from "./input.js";

const szemelyek = [];

const adat = await input("Kérek egy számot: ");
console.log(adat);

for (let i = 0; i < adat; i++) {
  const nev = await input("Kérek egy nevet: ");
  const email = await input("Kérek egy eamil címet: ");
  szemelyek.push({ nev, email });
}
console.log("A tanulók adatai: ");
for (const szemely of szemelyek) {
  console.log(`Név: ${szemely.nev}, Email: ${szemely.email}`);
}
