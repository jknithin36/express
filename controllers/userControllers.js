let users = [
  { id: 1, name: "Nithin", email: "jknithin36@gmail.com" },
  { id: 2, name: "Shiva", email: "Shiva@gmail.com" },
];

const nextId = (arr) =>
  arr.length ? Math.max(...arr.map((x) => x.id)) + 1 : 1;

exports.createUser = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }
  const newUser = { id: nextId(users), name, email };
  users.push(newUser);
  return res.status(201).json({ message: "New user created", data: newUser });
};

exports.getAllUsers = (req, res) => {
  if (users.length === 0) {
    return res.status(200).json({ message: "No users yet", data: [] });
  }
  return res.status(200).json(users);
};

exports.getUser = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  return res.status(200).json({ user });
};

exports.updateUser = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  const { name, email } = req.body;
  user.name = name ?? user.name;
  user.email = email ?? user.email;
  return res.status(200).json({ message: "User updated", user });
};
