function multipleOfThreeOrFive(n) {
    let sum = 0;
    if (n <= 0) return sum;
    else {
        if (n % 3 === 0 || n % 5 === 0) sum += n;
        return sum + multipleOfThreeOrFive(n - 1);
    }
}