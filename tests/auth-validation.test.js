import test from 'node:test'
import assert from 'node:assert/strict'
import { validateLoginInput } from '../src/features/auth/utils/validateLoginInput.js'
import { validateRegistrationInput } from '../src/features/auth/utils/validateRegistrationInput.js'
import { passwordRules } from '../src/features/auth/validation/passwordRules.js'

test('login accepts valid credentials', () => {
  assert.deepEqual(validateLoginInput({ email: 'user@example.com', password: 'Password1' }), {})
})

test('login rejects empty fields', () => {
  const errors = validateLoginInput({ email: '', password: '' })
  assert.ok(errors.email)
  assert.ok(errors.password)
})

test('login trims email whitespace', () => {
  assert.deepEqual(validateLoginInput({ email: ' user@example.com ', password: 'Password1' }), {})
})

test('login rejects malformed email', () => {
  assert.ok(validateLoginInput({ email: 'invalid-email', password: 'Password1' }).email)
})

test('login rejects short password', () => {
  assert.ok(validateLoginInput({ email: 'user@example.com', password: 'short' }).password)
})

test('registration accepts valid input', () => {
  assert.deepEqual(validateRegistrationInput({
    fullName: 'Mahima', email: 'user@example.com',
    password: 'Password1', confirmPassword: 'Password1', acceptedTerms: true
  }), {})
})

test('registration rejects short names', () => {
  assert.ok(validateRegistrationInput({
    fullName: 'A', email: 'user@example.com',
    password: 'Password1', confirmPassword: 'Password1', acceptedTerms: true
  }).fullName)
})

test('registration rejects invalid email', () => {
  assert.ok(validateRegistrationInput({
    fullName: 'Mahima', email: 'invalid',
    password: 'Password1', confirmPassword: 'Password1', acceptedTerms: true
  }).email)
})

test('registration rejects password mismatch', () => {
  assert.ok(validateRegistrationInput({
    fullName: 'Mahima', email: 'user@example.com',
    password: 'Password1', confirmPassword: 'Password2', acceptedTerms: true
  }).confirmPassword)
})

test('registration requires terms acceptance', () => {
  assert.ok(validateRegistrationInput({
    fullName: 'Mahima', email: 'user@example.com',
    password: 'Password1', confirmPassword: 'Password1', acceptedTerms: false
  }).acceptedTerms)
})

test('password rules enforce all four requirements', () => {
  assert.deepEqual(passwordRules.filter(rule => !rule.test('Password1')), [])
  assert.deepEqual(passwordRules.filter(rule => !rule.test('123')).map(rule => rule.id), ['length', 'uppercase', 'lowercase'])
})


