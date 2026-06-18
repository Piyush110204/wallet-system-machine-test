const { body, query } = require('express-validator');

const amountValidation = () => body('amount')
  .isFloat({ gt: 0 })
  .withMessage('Amount must be greater than zero')
  .customSanitizer((value) => Number(value).toFixed(2));

const creditValidation = [
  amountValidation(),
  body('description').optional({ nullable: true }).trim().isLength({ max: 255 }).withMessage('Description is too long')
];

const debitValidation = [
  amountValidation(),
  body('description').optional({ nullable: true }).trim().isLength({ max: 255 }).withMessage('Description is too long')
];

const historyValidation = [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100')
];

module.exports = {
  creditValidation,
  debitValidation,
  historyValidation
};
