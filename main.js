let users = {}; 

for (let i = 1; i <= 10; i++) {
    const name = prompt("Введите имя пользователя ");
    const age = +prompt("Введите возраст пользователя" );

    users[`Пользователь ${i}`] = {
        Имя: name,
        Возраст: age
    }
}

for (let key in users) {
    console.log(key);
    console.log(`Имя - ${users[key].Имя}`);
    console.log(`Возраст - ${users[key].Возраст}`);
}

console.log("Все пользователи:");
console.log(users);



