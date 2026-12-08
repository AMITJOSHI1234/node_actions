function getGreeting(name) {
  const target = name && name.trim() ? name.trim() : 'World';
  return `Hello, ${target}!`;
}

module.exports = { getGreeting };
