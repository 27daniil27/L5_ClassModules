import { SavingsAccount } from './savings.js';

const instances = [
    new SavingsAccount("Александр", 5000, false, 0.1),
    new SavingsAccount("Мария", 15000, false, 0.12)
];

console.log("--- Список счетов ---");
instances.forEach(instance => instance.show());

const cloned = SavingsAccount.clone(instances[0]);
console.log("Клон создан. Равен оригиналу по ссылке?", cloned === instances[0]); // false