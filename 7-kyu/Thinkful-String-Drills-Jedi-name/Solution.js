function greetJedi(first, last) {
    const f = last[0].toUpperCase() + last.slice(1, 3);
    const s = first[0].toUpperCase() + first[1];

    return `Greetings, master ${f + s}`;
}
