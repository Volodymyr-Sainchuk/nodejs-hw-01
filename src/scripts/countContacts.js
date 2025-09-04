import { PATH_DB } from '../constants/contacts.js';
import * as fs from 'node:fs/promises';
export const countContacts = async () => {
  try {
    const data = await fs.readFile(PATH_DB, 'utf-8');
    const contacts = JSON.parse(data);
    return contacts.length;
  } catch (err) {
    if (err.code === 'ENOENT') {
      return 0;
    }
    throw err;
  }
};

console.log(await countContacts());
