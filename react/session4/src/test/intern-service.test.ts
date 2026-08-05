import { describe, expect, test } from 'vitest'
import {
  createIntern,
  validateInternForm,
  calculateAverageScore,
  getScoreLabel,
  filterInterns,
  sortInternsByScore,
} from '../services/intern-service'
import type { Intern, InternFormState } from '../types/intern'


describe('createIntern', () => {

  const form: InternFormState = {
    name: '  Rahul  ',
    score: 91.6,
    isPresent: true,
    role: 'Frontend',
  }


  test('generates an id', () => {
    const intern = createIntern(form, () => 123)

    expect(intern.id).toBe(123)
  })


  test('trims the name', () => {
    const intern = createIntern(form, () => 1)

    expect(intern.name).toBe('Rahul')
  })


  test('rounds the score', () => {
    const intern = createIntern(form, () => 1)

    expect(intern.score).toBe(92)
  })


  test('throws error when creating intern with invalid form', () => {

    const invalidForm: InternFormState = {
      name: '',
      score: 80,
      isPresent: true,
      role: 'Frontend',
    }


    expect(() =>
      createIntern(invalidForm, () => 1)
    ).toThrow('Name is required')

  })

})



describe('validateInternForm', () => {

  test('returns error for empty name', () => {

    const form: InternFormState = {
      name: '',
      score: 80,
      isPresent: true,
      role: 'Frontend',
    }


    expect(validateInternForm(form))
      .not.toBeNull()

  })


  test('returns error for score greater than 100', () => {

    const form: InternFormState = {
      name: 'Rahul',
      score: 101,
      isPresent: true,
      role: 'Frontend',
    }


    expect(validateInternForm(form))
      .not.toBeNull()

  })


  test('returns null when form is valid', () => {

    const form: InternFormState = {
      name: 'Rahul',
      score: 90,
      isPresent: true,
      role: 'Frontend',
    }


    expect(validateInternForm(form))
      .toBeNull()

  })

})



describe('calculateAverageScore', () => {

  test('returns 0 for an empty list', () => {

    expect(calculateAverageScore([]))
      .toBe(0)

  })


  test('returns the correct average', () => {

    const interns: Intern[] = [
      {
        id: 1,
        name: 'Rahul',
        score: 80,
        isPresent: true,
        role: 'Frontend',
      },
      {
        id: 2,
        name: 'Priya',
        score: 100,
        isPresent: true,
        role: 'Backend',
      },
    ]


    expect(calculateAverageScore(interns))
      .toBe(90)

  })


  test('rounds the average correctly', () => {

    const interns: Intern[] = [
      {
        id: 1,
        name: 'Rahul',
        score: 80,
        isPresent: true,
        role: 'Frontend',
      },
      {
        id: 2,
        name: 'Priya',
        score: 81,
        isPresent: true,
        role: 'Backend',
      },
    ]


    expect(calculateAverageScore(interns))
      .toBe(81)

  })

})



describe('getScoreLabel', () => {

  test("returns 'Pass' for 50", () => {
    expect(getScoreLabel(50))
      .toBe('Pass')
  })


  test("returns 'Fail' for 49", () => {
    expect(getScoreLabel(49))
      .toBe('Fail')
  })


  test("returns 'Pass' for 100", () => {
    expect(getScoreLabel(100))
      .toBe('Pass')
  })

})



describe('filterInterns', () => {

  const interns: Intern[] = [
    {
      id: 1,
      name: 'Rahul',
      score: 90,
      isPresent: true,
      role: 'Frontend',
    },
    {
      id: 2,
      name: 'Priya',
      score: 85,
      isPresent: true,
      role: 'Backend',
    },
  ]


  test('returns all interns when query is empty', () => {

    expect(filterInterns(interns, ''))
      .toEqual(interns)

  })


  test('matches on name', () => {

    expect(filterInterns(interns, 'Rahul'))
      .toEqual([interns[0]])

  })


  test('matches on role', () => {

    expect(filterInterns(interns, 'Backend'))
      .toEqual([interns[1]])

  })


  test('is case-insensitive', () => {

    expect(filterInterns(interns, 'frontend'))
      .toEqual([interns[0]])

  })

})



describe('sortInternsByScore', () => {

  const interns: Intern[] = [
    {
      id: 1,
      name: 'Rahul',
      score: 80,
      isPresent: true,
      role: 'Frontend',
    },
    {
      id: 2,
      name: 'Priya',
      score: 95,
      isPresent: true,
      role: 'Backend',
    },
    {
      id: 3,
      name: 'Kiran',
      score: 60,
      isPresent: true,
      role: 'Testing',
    },
  ]


  test('sorts interns by score in ascending order', () => {

    const result =
      sortInternsByScore(interns, 'asc')


    expect(result.map(intern => intern.score))
      .toEqual([60, 80, 95])

  })


  test('sorts interns by score in descending order', () => {

    const result =
      sortInternsByScore(interns, 'desc')


    expect(result.map(intern => intern.score))
      .toEqual([95, 80, 60])

  })


  test('does not mutate original interns array', () => {

    const original = [...interns]


    sortInternsByScore(interns, 'asc')


    expect(interns)
      .toEqual(original)

  })

})

// The duplicated setup was checked across the test files.

// Some InternFormState objects were repeated, but most tests required different values for the specific scenario being tested.

// A test factory would only improve readability if the same object structure was repeated many times. Currently, keeping the setup close to each test makes the test intention clearer.