const users = [
  { id: 1, name: "Akshay", role: "Admin" },
  { id: 2, name: "Rahul", role: "User" },
  { id: 3, name: "Priya", role: "Admin" },
  { id: 4, name: "Aman", role: "User" },
  { id: 5, name: "Sneha", role: "User" },
];

const groupedUsers = {};

for (let i = 0; i < users.length; i++) {
  const user = users[i];

  if (!groupedUsers[user.role]) {
    groupedUsers[user.role] = [];
  }

  groupedUsers[user.role].push(user);
}

console.log(groupedUsers);
