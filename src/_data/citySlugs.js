const cities = require("./cities.js");

module.exports = cities.reduce((acc, c) => {
  acc[c.name] = c.slug;
  return acc;
}, {});
