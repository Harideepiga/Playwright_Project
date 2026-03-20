export const users = {
  admin: { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD },
  invalid: { email: 'wrong@mail.com', password: 'wrongpass' }
};