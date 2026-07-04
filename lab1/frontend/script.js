document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('inputArray');
    const button = document.getElementById('sortButton');
    const result = document.getElementById('result');

    const parseInput = (value) => {
        const trimmed = value.trim();
        if (!trimmed) {
            return [];
        }

        const parts = trimmed.split(/[\s,]+/).filter(Boolean);
        const numbers = parts.map((part) => Number(part));

        if (numbers.some((number) => Number.isNaN(number))) {
            throw new Error('Please enter valid numbers only.');
        }

        return numbers;
    };

    const sortArray = () => {
        try {
            const numbers = parseInput(input.value);
            const sorted = quickSort(numbers);
            result.textContent = `Sorted array: [${sorted.join(', ')}]`;
            result.className = 'result';
        } catch (error) {
            result.textContent = error.message;
            result.className = 'result error';
        }
    };

    button.addEventListener('click', sortArray);
    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            sortArray();
        }
    });
});
