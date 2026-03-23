
export const getUsers = () => {
  return JSON.parse(localStorage.getItem("users")) || [];
};


export const saveUsers = (users) => {
  localStorage.setItem("users", JSON.stringify(users));
};


export const registerUser = (user) => {
  const users = getUsers();

 
  const exists = users.find(u => u.email === user.email);
  if (exists) {
    return { success: false, message: "User already exists" };
  }

  users.push(user);
  saveUsers(users);

  return { success: true };
};


export const loginUser = (email, password) => {
  const users = getUsers();

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return { success: false, message: "Invalid credentials" };
  }

  localStorage.setItem("currentUser", JSON.stringify(user));
  return { success: true };
};