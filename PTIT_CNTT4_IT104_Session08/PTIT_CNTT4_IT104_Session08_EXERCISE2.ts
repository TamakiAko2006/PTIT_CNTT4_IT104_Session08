function findLongestUniqueWord<T extends string>(input: T): string {
    const words = input.split(/\s+/);
    let longestWord = "";

    for (const word of words) {
        const sortedChars = word.split("").sort((a, b) => a.localeCompare(b));
        let hasDuplicate = false;

        for (let i = 0; i < sortedChars.length - 1; i++) {
            if (sortedChars[i] === sortedChars[i + 1]) {
                hasDuplicate = true;
                break;
            }
        }

        if (!hasDuplicate && word.length > longestWord.length) {
            longestWord = word;
        }
    }

    return longestWord;
}

const testString = "hello world apple banana orange pumpkin cucumber";
console.log(findLongestUniqueWord(testString));
