
export class RandomUtils {

    generateRandomEmail(): string {

        return `test${Date.now()}@example.com`;

    }

    generateRandomNumber(): number {

        return Math.floor(100000 + Math.random() * 900000);

    }

}
