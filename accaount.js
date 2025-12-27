export class BankAccount {
    #owner;
    #balance;
    #isBlocked;

    constructor(owner = "Anonymous", balance = 0, isBlocked = false) {
        this.#owner = owner;
        this.#balance = balance;
        this.#isBlocked = isBlocked;
    }

    get owner() { return this.#owner; }
    get balance() { return this.#balance; }
    get isBlocked() { return this.#isBlocked; }

    set owner(value) {
        if (typeof value === "string") this.#owner = value;
        else console.error("Имя владельца должно быть строкой");
    }

    set balance(value) {
        if (typeof value === "number") this.#balance = value;
        else console.error("Баланс должен быть числом");
    }

    set isBlocked(value) {
        if (typeof value === "boolean") this.#isBlocked = value;
        else console.error("Статус блокировки должен быть булевым значением");
    }

    #securityCheck() {
        this.#isBlocked = true;
        console.log(`Система: Счет ${this.#owner} временно заблокирован для проверки.`);
    }

    show() {
        console.log(`Владелец: ${this.#owner}, Баланс: ${this.#balance}, Заблокирован: ${this.#isBlocked}`);
    }

    delete() {
        Object.keys(this).forEach(key => delete this[key]);
        console.log("Данные экземпляра очищены");
    }

    copy() {
        return this;
    }

    static clone(orig) {
        return new BankAccount(orig.owner, orig.balance, orig.isBlocked);
    }

    triggerSecurity() {
        this.#securityCheck();
    }
}