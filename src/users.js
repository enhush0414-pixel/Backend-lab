export const users = [
  { id: 1, name: "Бат", email: "bat@example.com", role: "admin", password: "1234" },
  { id: 2, name: "Сараа", email: "saraa@example.com", role: "user", password: "abcd" },
  { id: 3, name: "Болд", email: "bold@example.com", role: "user", password: "qwer" },
  { id: 4, name: "Номин", email: "nomin@example.com", role: "admin", password: "zxcv" }
];

export function findUserById(id) {
  return users.find((user) => user.id === id);
}

export function findByEmail(email) {
  return users.find((user) => user.email === email);
}

export function countAdmins() {
  return users.filter((user) => user.role === "admin").length;
}

export function removePassword(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}
