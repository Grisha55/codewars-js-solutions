function interpreter(syntax) {
    const memory = new Map();
    let pointer = 0;
    let output = "";

    for (const cmd of syntax) {
        if (cmd === ">") {
            pointer++;
        } else if (cmd === "<") {
            pointer--;
        } else if (cmd === "+") {
            memory.set(pointer, ((memory.get(pointer) || 0) + 1) % 256);
        } else if (cmd === "*") {
            output += String.fromCharCode(memory.get(pointer) || 0);
        }
    }

    return output;
}
