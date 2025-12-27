import { BankAccount } from './account.js';

export class SavingsAccount extends BankAccount {
    #interestRate;

    constructor(owner, balance, isBlocked, interestRate = 0.05) {
        super(owner, balance, isBlocked);
        this.#interestRate = interestRate;
    }

    get interestRate() {
        return this.#interestRate;
    }

    set interestRate(value) {
        if (typeof value === "number") {
            this.#interestRate = value;
        } else {
            console.error("Ставка должна быть числом");
        }
    }

    show() {
        console.log(
            `[Сберегательный] Владелец: ${this.owner}, Баланс: ${this.balance}, Ставка: ${this.#interestRate * 100}%`
        );
    }

    static clone(orig) {
        return new SavingsAccount(orig.owner, orig.balance, orig.isBlocked, orig.interestRate);
    }
}