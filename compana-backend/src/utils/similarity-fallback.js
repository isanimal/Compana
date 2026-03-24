const exampleCases = require("../data/example-cases");

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(text) {
  const normalizedText = normalizeText(text);

  return normalizedText ? normalizedText.split(" ") : [];
}

function buildTermFrequency(tokens) {
  return tokens.reduce((frequencyMap, token) => {
    frequencyMap[token] = (frequencyMap[token] || 0) + 1;
    return frequencyMap;
  }, {});
}

function cosineSimilarity(leftText, rightText) {
  const leftFrequency = buildTermFrequency(tokenize(leftText));
  const rightFrequency = buildTermFrequency(tokenize(rightText));
  const dimensions = new Set([
    ...Object.keys(leftFrequency),
    ...Object.keys(rightFrequency),
  ]);

  let dotProduct = 0;
  let leftMagnitude = 0;
  let rightMagnitude = 0;

  dimensions.forEach((dimension) => {
    const leftValue = leftFrequency[dimension] || 0;
    const rightValue = rightFrequency[dimension] || 0;

    dotProduct += leftValue * rightValue;
    leftMagnitude += leftValue * leftValue;
    rightMagnitude += rightValue * rightValue;
  });

  if (leftMagnitude === 0 || rightMagnitude === 0) {
    return 0;
  }

  return dotProduct / (Math.sqrt(leftMagnitude) * Math.sqrt(rightMagnitude));
}

function findSimilarCase(story, minimumSimilarity = 0.45) {
  const rankedCases = exampleCases
    .map((exampleCase) => ({
      ...exampleCase,
      similarity: cosineSimilarity(story, exampleCase.story),
    }))
    .sort((left, right) => right.similarity - left.similarity);

  const bestMatch = rankedCases[0];

  if (!bestMatch || bestMatch.similarity < minimumSimilarity) {
    return null;
  }

  return {
    id: bestMatch.id,
    similarity: bestMatch.similarity,
    output: bestMatch.output,
  };
}

module.exports = {
  exampleCases,
  normalizeText,
  tokenize,
  buildTermFrequency,
  cosineSimilarity,
  findSimilarCase,
};
