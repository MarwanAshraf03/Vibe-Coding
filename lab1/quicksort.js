(function (root, factory) {
    const api = factory();

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    }

    root.quickSort = api.quickSort;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    function dualPivotQuickSort(arr, low, high) {
        if (low >= high) {
            return;
        }

        if (arr[low] > arr[high]) {
            [arr[low], arr[high]] = [arr[high], arr[low]];
        }

        const pivot1 = arr[low];
        const pivot2 = arr[high];
        let less = low + 1;
        let great = high - 1;
        let i = less;

        while (i <= great) {
            if (arr[i] < pivot1) {
                [arr[i], arr[less]] = [arr[less], arr[i]];
                less++;
                i++;
            } else if (arr[i] > pivot2) {
                [arr[i], arr[great]] = [arr[great], arr[i]];
                great--;
            } else {
                i++;
            }
        }

        less--;
        great++;

        [arr[low], arr[less]] = [arr[less], arr[low]];
        [arr[high], arr[great]] = [arr[great], arr[high]];

        dualPivotQuickSort(arr, low, less - 1);

        if (pivot1 < pivot2) {
            dualPivotQuickSort(arr, less + 1, great - 1);
        }

        dualPivotQuickSort(arr, great + 1, high);
    }

    function quickSort(arr) {
        if (!Array.isArray(arr)) {
            throw new TypeError('quickSort expects an array');
        }

        const sorted = [...arr];
        dualPivotQuickSort(sorted, 0, sorted.length - 1);
        return sorted;
    }

    if (typeof require !== 'undefined' && require.main === module) {
        const numbers = [64, 34, 25, 12, 22, 11, 90];
        console.log('Original:', numbers);
        console.log('Sorted:', quickSort(numbers));
    }

    return { quickSort };
});
