class Telephone {
  constructor() {
    this.phoneNumbers = [];
    this.observers = [];
  }

  // Add a new phone number
  addPhoneNumber(phoneNumber) {
    if (!this.phoneNumbers.includes(phoneNumber)) {
      this.phoneNumbers.push(phoneNumber);
    }
  }

  // Remove an existing phone number
  removePhoneNumber(phoneNumber) {
    this.phoneNumbers = this.phoneNumbers.filter(
      (number) => number !== phoneNumber,
    );
  }

  // Dial a phone number
  dialPhoneNumber(phoneNumber) {
    if (this.phoneNumbers.includes(phoneNumber)) {
      console.log(`Dialing ${phoneNumber}...`);
      this.notifyObservers(phoneNumber);
    } else {
      console.log(`Phone number ${phoneNumber} not found.`);
    }
  }

  // Add an observer
  addObserver(observer) {
    this.observers.push(observer);
  }

  // Remove an observer
  removeObserver(observer) {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  // Notify observers when a phone number is dialed
  notifyObservers(phoneNumber) {
    this.observers.forEach((observer) => observer.update(phoneNumber));
  }

  getPhoneNumbers() {
    return [...this.phoneNumbers];
  }
}

// first observer
class printPhoneNumberObserver {
  update(phoneNumber) {
    console.log(`Observer: Phone number ${phoneNumber} was dialed.`);
  }
}

// second observer
class nowdiallingObserver {
  update(phoneNumber) {
    console.log(`Observer: Now dialing ${phoneNumber}...`);
  }
}

// Example usage

// Create a telephone instance
const telephone = new Telephone();

// Create observers
const observer1 = new printPhoneNumberObserver();
const observer2 = new nowdiallingObserver();

// Add observers to the telephone
telephone.addObserver(observer1);
telephone.addObserver(observer2);

// Add phone numbers
telephone.addPhoneNumber("+2347051607586");
telephone.addPhoneNumber("+2348034567890");

// Dial a phone number
telephone.dialPhoneNumber("+2347051607586");
telephone.dialPhoneNumber("+2348034567890");

// Remove phone number
telephone.removePhoneNumber("+2348034567890");

// Showing list of phone numbers
console.log(telephone.getPhoneNumbers());

// Adding an unknown number
telephone.dialPhoneNumber("+2347056454387");
