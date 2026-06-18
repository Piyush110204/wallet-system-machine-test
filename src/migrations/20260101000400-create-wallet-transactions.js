'use strict';

const { TRANSACTION_TYPES } = require('../utils/constants');

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('wallet_transactions', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      userId: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      transactionType: {
        allowNull: false,
        type: Sequelize.ENUM(TRANSACTION_TYPES.CREDIT, TRANSACTION_TYPES.DEBIT)
      },
      amount: {
        allowNull: false,
        type: Sequelize.DECIMAL(15, 2)
      },
      description: {
        allowNull: true,
        type: Sequelize.STRING
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    await queryInterface.addIndex('wallet_transactions', ['userId', 'createdAt']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('wallet_transactions');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_wallet_transactions_transactionType";');
  }
};
