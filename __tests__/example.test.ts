import { describe, it, expect } from '@jest/globals'

function sum(a: number, b: number): number {
    return a + b
}

describe('sum', () => {
    it('adds two positive numbers correctly', () => {
        expect(sum(2, 3)).toBe(5)
    })
})
