/**
 * Image helper utilities for base64 conversion and formatting
 */

/**
 * Converts a file buffer into a base64 Data URI
 * @param {Buffer} buffer 
 * @param {string} mimeType 
 * @returns {string} base64 Data URI
 */
const bufferToBase64DataUri = (buffer, mimeType = 'image/jpeg') => {
  const base64 = buffer.toString('base64');
  return `data:${mimeType};base64,${base64}`;
};

/**
 * Extracts raw base64 string and mimeType from Data URI
 * @param {string} dataUri 
 * @returns {{ mimeType: string, data: string }}
 */
const parseDataUri = (dataUri) => {
  const matches = dataUri.match(/^data:(.+);base64,(.+)$/);
  if (!matches) {
    return { mimeType: 'image/jpeg', data: dataUri };
  }
  return {
    mimeType: matches[1],
    data: matches[2]
  };
};

module.exports = {
  bufferToBase64DataUri,
  parseDataUri
};
