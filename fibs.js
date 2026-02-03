#!/usr/bin/env node

function fibs(n) {
  if (n === 0) {
    return [];
  } else if (n === 1) {
    return [0];
  } else {
    const array = [0, 1];

    for (let i = 0; i < n - 2; i++) {
      array.push(array[i] + array[i + 1]);
    }

    return array;
  }
}

function fibsRec(n) {
  if (n === 0) {
    return [];
  } else if (n === 1) {
    return [0];
  } else if (n === 2) {
    return [0, 1];
  } else {
    const array = fibsRec(n - 1);
    array.push(array.at(-1) + array.at(-2));
    return array;
  }
}
