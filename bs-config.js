module.exports = {
  proxy: "http://localhost:4000", // your Express app
  files: ["public/**/*.*", "views/**/*.hbs"],
  open: false,
  reloadDelay: 500
};