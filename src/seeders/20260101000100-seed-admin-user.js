'use strict';

const bcrypt = require('bcrypt');
const { USER_ROLES } = require('../utils/constants');

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS || 12);
    const email = process.env.ADMIN_EMAIL || 'admin@example.com';
    const password = process.env.ADMIN_PASSWORD || 'Admin@12345';
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const [existingAdmin] = await queryInterface.sequelize.query(
      'SELECT id FROM users WHERE email = :email LIMIT 1',
      {
        replacements: { email },
        type: queryInterface.sequelize.QueryTypes.SELECT
      }
    );

    if (existingAdmin) {
      return;
    }

    await queryInterface.bulkInsert('users', [{
      name: process.env.ADMIN_NAME || 'Admin User',
      email,
      password: hashedPassword,
      role: USER_ROLES.ADMIN,
      createdAt: now,
      updatedAt: now
    }]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', {
      email: process.env.ADMIN_EMAIL || 'admin@example.com'
    });
  }
};
