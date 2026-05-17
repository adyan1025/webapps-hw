const ClickSortable = (items, column, dataType) => {
    return [...items].sort((a, b) => {
        const aVal = a[column];
        const bVal = b[column];

        const aNull = aVal === null || aVal === undefined || aVal === "";
        const bNull = bVal === null || bVal === undefined || bVal === "";
        if (aNull && bNull) return 0;
        if (aNull) return -1;
        if (bNull) return 1;

        if (dataType === "number") {
            const aNum = parseFloat(String(aVal).replace(/[^0-9.-]/g, ""));
            const bNum = parseFloat(String(bVal).replace(/[^0-9.-]/g, ""));
            return aNum - bNum;
        }
        if (dataType === "date") {
            return new Date(aVal) - new Date(bVal);
        }
        return String(aVal).toLowerCase().localeCompare(String(bVal).toLowerCase());
    });
};