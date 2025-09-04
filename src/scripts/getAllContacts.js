import { PATH_DB } from '../constants/contacts.js';
import * as fs from 'node:fs/promises';
export const getAllContacts = async () => {
  try {
    const data = await fs.readFile(PATH_DB, 'utf-8');
    const contacts = JSON.parse(data);
    return contacts;
  } catch (err) {
    if (err.code === 'ENOENT') {
      return [];
    }
    throw err;
  }
};

if (process.argv[1].includes('getAllContacts.js')) {
  getAllContacts()
    .then((contacts) => {
      console.log('Всі контакти:', contacts);
    })
    .catch((err) => {
      console.error('Помилка при отриманні контактів:', err);
    });
}
console.log(await getAllContacts());
