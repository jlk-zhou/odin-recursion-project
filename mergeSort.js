function mergeSort(array) {
  if (array.length === 0 || array.length === 1) {
    return array;
  } else {
    // Split the array in two halves
    const halfWayPoint = Math.floor(array.length / 2);
    const rawLeft = array.slice(0, halfWayPoint);
    const rawRight = array.slice(halfWayPoint);
    // Sort left array
    const sortedLeft = mergeSort(rawLeft);
    // Sort right array
    const sortedRight = mergeSort(rawRight);
    // Merge together
    const sortedMerged = [];
    // Stop if we've done plugging in either half
    while (sortedLeft.length !== 0 && sortedRight.length !== 0) {
      if (sortedLeft[0] > sortedRight[0]) {
        // Move the first element from smaller half to merged
        sortedMerged.push(sortedRight.shift(0));
      } else if (sortedLeft[0] < sortedRight[0]) {
        sortedMerged.push(sortedLeft.shift(0));
      } else {
        // Push both if equal
        sortedMerged.push(sortedLeft.shift(0));
        sortedMerged.push(sortedRight.shift(0));
      }
    }

    // Add the results from whichever array that still has value
    const result = [...sortedMerged, ...sortedLeft, ...sortedRight];
    return result;
  }
}