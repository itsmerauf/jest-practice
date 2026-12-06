import {analyzeArray} from './analyzeArray.js';

test('analyzeArray returns correct analysis for a non-empty array', () => {
  const input = [1, 2, 3, 4, 5];
  const expectedOutput = {
    average: 3,
    min: 1,
    max: 5,
    length: 5,
  };
  expect(analyzeArray(input)).toEqual(expectedOutput);
});

test('analyzeArray returns correct analysis for an empty array', () => {
  const input = [];
  const expectedOutput = {
    average: 0,
    min: Infinity,
    max: -Infinity,
    length: 0,
  };
  expect(analyzeArray(input)).toEqual(expectedOutput);
});