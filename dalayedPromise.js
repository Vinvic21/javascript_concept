function sayHello(name, delay) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Hello, ${name}!`);
        }, delay);
    });
}

sayHello("Victor", 2000).then((greeting) => {
    console.log(greeting);
});     