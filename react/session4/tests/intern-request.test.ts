import { describe, expect, test } from 'vitest'
import { prepareInternRequest } from '../utils/intern-request'

describe('prepareInternRequest', () => {
  test('validates and prepares the intern request payload', () => {
    const formData = {
      name: '  Rahul  ',
      role: '  Frontend  ',
      score: 92,
    }

    const result = prepareInternRequest(formData)

    expect(result).toEqual({
      url: '/api/interns',
      options: {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: 'Rahul',
          role: 'Frontend',
          score: 92,
        }),
      },
    })
  })
})

/*
This test requires zero mocking because prepareInternRequest() is pure.

It receives ordinary input data and returns an ordinary object.
It does not access fetch, window, localStorage, Date, or console.
*/