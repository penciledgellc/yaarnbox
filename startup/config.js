
module.exports = function () {
  if (!process.env.PRIVATE_KEY) {
    throw new Error("FATAL ERROR: privateKey isn't defined.");
  }
};
