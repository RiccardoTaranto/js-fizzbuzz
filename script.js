
// ✅ Scrivi un programma che stampi i numeri da 1 a 100 

// ✅ per i multipli di 3 stampi “Fizz” al posto del numero

// ✅ per i multipli di 5 stampi “Buzz” al posto del numero

// ✅ Per i numeri che sono sia multipli di 3 che di 5 stampi FizzBuzz.


// FizzBuzz

for (let i = 1; i <= 100; i++) {
    console.log(i);
    // Ciclo|Loop da 1 a 100

    if (i % 3 === 0 && i % 5 === 0) {       // MEMO: metti sempre le condizioni più specifiche prima di quelle più generali, altrimenti vengono oscurate.
        console.log("FizzBuzz");
        // Se i è un multiplo di 3 e di 5, stampa "FizzBuzz"
    } else if (i % 3 === 0) {
        console.log("Fizz");
        // Se i è un multiplo di 3, stampa "Fizz"
    } else if(i % 5 === 0) {
        console.log("Buzz");
        // Se i è un multiplo di 5, stampa "Buzz"
    } else {
        console.log(i);
        // Altrimenti, stampa il numero
    }
}