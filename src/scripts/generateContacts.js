import { createFakeContact } from '../utils/createFakeContact.js';
import { PATH_DB } from '../constants/contacts.js';
import * as fs from 'node:fs/promises';

export const generateContacts = async (number) => {
  try {
    let existingContacts = [];
    try {
      const data = await fs.readFile(PATH_DB, 'utf-8');
      existingContacts = JSON.parse(data);
    } catch (err) {
      if (err.code !== 'ENOENT') throw err;
    }

    const newContacts = Array.from({ length: number }, () =>
      createFakeContact(),
    );

    const allContacts = [...existingContacts, ...newContacts];

    await fs.writeFile(PATH_DB, JSON.stringify(allContacts, null, 2), 'utf-8');

    console.log(
      `${number} контактів додано. Загальна кількість: ${allContacts.length}`,
    );
  } catch (err) {
    console.error('Помилка при генерації контактів:', err);
  }
};

generateContacts(5);
