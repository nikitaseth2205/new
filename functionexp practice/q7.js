const printPrimes = (limit) => {
  for (let i = 2; i <= limit; i++) {
    let prime = true;

    for (let j = 2; j <= Math.sqrt(i); j++) {
      if (i % j === 0) {
        prime = false;
        break;
      }
    }

    if (prime) console.log(i);
  }
};

printPrimes(10);
