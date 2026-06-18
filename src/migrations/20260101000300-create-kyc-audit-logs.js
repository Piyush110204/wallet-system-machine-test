'use strict';

const { KYC_ACTION } = require('../utils/constants');

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('kyc_audit_logs', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      kycId: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: {
          model: 'kycs',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      action: {
        allowNull: false,
        type: Sequelize.ENUM(KYC_ACTION.SUBMITTED, KYC_ACTION.APPROVED, KYC_ACTION.REJECTED)
      },
      performedBy: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      remarks: {
        allowNull: true,
        type: Sequelize.TEXT
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    await queryInterface.addIndex('kyc_audit_logs', ['kycId']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('kyc_audit_logs');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_kyc_audit_logs_action";');
  }
};
