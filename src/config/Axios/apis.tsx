//auth
export const LOGIN = "auth/login";

//user
export const USER_ADD = "users/add";
export const UPDATE_USER = (id: number) => `users/${id}`;
export const USER_LIST = (limit: number, skip: number) =>
  `users?limit=${limit}&skip=${skip}`;
