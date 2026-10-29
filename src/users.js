// Гэрийн дасгал: users module
export const users = [
    { id: 1, name: "Bat", email: "bat@example.com", role: "USER", password: "Secret123!" },
    { id: 2, name: "Dorj", email: "dorj@example.com", role: "ADMIN", password: "Admin456!" },
    { id: 3, name: "Sara", email: "sara@example.com", role: "USER", password: "Sara789!" },
    { id: 4, name: "Tuya", email: "tuya@example.com", role: "ADMIN", password: "Tuya000!" },
  ];
  
  export function findUserById(id) {
    return users.find((user) => user.id === id);
  }
  
  export function findByEmail(email) {
    return users.find((user) => user.email === email);
  }
  
  export function countAdmins() {
    return users.filter((user) => user.role === "ADMIN").length;
  }