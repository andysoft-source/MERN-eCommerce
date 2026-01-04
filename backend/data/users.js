import bcrypt from 'bcrypt';

const users = [
  {
    name: 'andy',
    email: 'andychan93330@gmail.com',
    password: bcrypt.hashSync('admin123', 10),
    isAdmin: true
  },
  {
    name: 'andy',
    email: 'andychan93330@gmail.com',
    password: bcrypt.hashSync('john123', 10),
    isAdmin: false
  },
  {
    name: 'andy',
    email: 'andychan93330@gmail.com',
    password: bcrypt.hashSync('alice123', 10),
    isAdmin: false
  },
  {
    name: 'andy',
    email: 'andychan93330@gmail.com',
    password: bcrypt.hashSync('eva123', 10),
    isAdmin: false
  },
  {
    name: 'andy',
    email: 'andychan93330@gmail.com',
    password: bcrypt.hashSync('david123', 10),
    isAdmin: false
  }
];

export default users;
