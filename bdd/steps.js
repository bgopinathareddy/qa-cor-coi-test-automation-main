const { test } = require('@playwright/test');

function validate(description) {
  if (!description || typeof description !== 'string') {
    throw new Error('Step description must be a non-empty string');
  }
}

async function Given(description, fn) {
  validate(description);
  await test.step(`Given ${description}`, fn);
}

async function When(description, fn) {
  validate(description);
  await test.step(`When ${description}`, fn);
}

async function Then(description, fn) {
  validate(description);
  await test.step(`Then ${description}`, fn);
}

async function And(description, fn) {
  validate(description);
  await test.step(`And ${description}`, fn);
}

module.exports = { Given, When, Then, And };