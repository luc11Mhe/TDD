type User = {
  name: string;
};

export function createUser(input: any): User {
  const createdUser = {
    avatar: input.avatar,
    email: input.email,
    name: input.name,
  };

  return createdUser;
}

const checkEmail = (inputEmail: string): boolean => {
  return true;
};