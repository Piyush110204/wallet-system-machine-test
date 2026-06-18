'use strict';

const { KYC_STATUS } = require('../utils/constants');

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('kycs', {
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
      documentNumber: {
        allowNull: false,
        type: Sequelize.STRING
      },
      documentType: {
        allowNull: false,
        type: Sequelize.STRING
      },
      status: {
        allowNull: false,
        type: Sequelize.ENUM(KYC_STATUS.PENDING, KYC_STATUS.APPROVED, KYC_STATUS.REJECTED),
        defaultValue: KYC_STATUS.PENDING
      },
      remarks: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      approvedBy: {
        allowNull: true,
        type: Sequelize.INTEGER,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      approvedAt: {
        allowNull: true,
        type: Sequelize.DATE
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    await queryInterface.addIndex('kycs', ['userId']);
    await queryInterface.addIndex('kycs', ['status']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('kycs');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_kycs_status";');
  }
};
