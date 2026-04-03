function factorial(num) {
    try {
        
        if (typeof num !== 'number' || isNaN(num)) {
            throw new Error("Input must be a valid number.");
        }
        if (num < 0) {
            throw new Error("Factorial is not defined for negative numbers.");
        }
        if (!Number.isInteger(num)) {
            throw new Error("Input must be an integer.");
        }

        
        if (num === 0 || num === 1) {
            return 1;
        }

        
        return num * factorial(num - 1);

    } catch (error) {
        
        return `Error: ${error.message}`;
    }
}

console.log(factorial(5));    
