// Esercizio 1 comparazione età tra due utenti
class User {
  constructor(_firstName, _lastName, _age, _location) {
    this.firstName = _firstName;
    this.lastName = _lastName;
    this.age = _age;
    this.location = _location;
  }
  comparareAge(otherUser) {
    if (this.age > otherUser.age) {
      return `${this.firstName} è più vecchio di ${otherUser.firstName}`;
    } else if (this.age < otherUser.age) {
      return `${this.firstName} è più giovane di ${otherUser.firstName}`;
    } else {
      return `${this.firstName} e ${otherUser.firstName} hanno la stessa età`;
    }
  }
}

const user1 = new User("Lionel", "Messi", 38, "Rosario");
const user2 = new User("Cristiano", "Ronaldo", 40, "Funchal");
console.log(user1.comparareAge(user2));

// Esercizio 2 Pet e ownerPet
class Pet {
  constructor(_petName, _ownerName, _species, _breed) {
    this.petName = _petName;
    this.ownerName = _ownerName;
    this.species = _species;
    this.breed = _breed;
  }
  compareOwner(otherPet) {
    return this.ownerName.toLowerCase() === otherPet.ownerName.toLowerCase();
  }
}

const pets = [];

const petNameInput = document.getElementById("pet-name");
const ownerNameInput = document.getElementById("owner-name");
const speciesInput = document.getElementById("species-pet");
const breedInput = document.getElementById("breed-pet");
// recupero form
const formPet = document.getElementById("form-pet");
const petList = document.getElementById("pet-list");

formPet.addEventListener("submit", function (event) {
  event.preventDefault();
  const petName = petNameInput.value;
  const ownerName = ownerNameInput.value;
  const species = speciesInput.value;
  const breed = breedInput.value;
  // creo oggetto con una classe
  const newPet = new Pet(petName, ownerName, species, breed);
  pets.push(newPet);

  //   aggiungo i pets nella lista
  const li = document.createElement("li");
  li.innerHTML = `
  <p> <span class="text-primary fw-bold fs-5">Nome:</span> ${newPet.petName}</p>
  <p><span class="text-primary fw-bold fs-5">Proprietario:</span> ${newPet.ownerName}</p>
  <p><span class="text-primary fw-bold fs-5">Specie:</span> ${newPet.species}</p>
  <p><span class="text-primary fw-bold fs-5">Razza:</span> ${newPet.breed}</p>
   <hr class="border border-primary border-3 opacity-75 mt-3" />
`;
  petList.appendChild(li);

  // verifico se il proprietario è lo stesso
  const compareOwner = pets.filter(
    (p) => p !== newPet && p.compareOwner(newPet)
  );
  if (compareOwner.length > 0) {
    alert(`è presente nella lista un altro animale di ${newPet.ownerName}`);
  }
  // reset form
  formPet.reset();
});
