function searchNames(login) {
  return login.filter((item, i) => {
    if (i % 2 !== 0) {
      const log = login[i - 1];
      return log.startsWith(".") || log.endsWith(".");
    }
    return false;
  });
}
