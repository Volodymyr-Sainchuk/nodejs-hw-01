import { readContacts } from './utils/readContacts.js';

const app = async () => {
  const contacts = await readContacts();
  console.log(contacts);
};

app();
