function decomposeSingleStrand(dna) {
  const result = [];

  for (let offset = 0; offset < 3; offset++) {
    const prefix = dna.slice(0, offset);
    const rest = dna.slice(offset);
    const groups = [];

    for (let i = 0; i < rest.length; i += 3) {
      groups.push(rest.slice(i, i + 3));
    }

    const line = (prefix ? prefix + " " : "") + groups.join(" ");
    result.push(`Frame ${offset + 1}: ${line}`);
  }

  return result.join("\n");
}
