var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
let mongoose = require('mongoose');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Kết nối Cơ sở dữ liệu MongoDB
mongoose.connect('mongodb://localhost:27017/NNPTUD-C6');
mongoose.connection.on('connected', function () {
  console.log("Mongoose connected to NNPTUD-C6");
});
mongoose.connection.on('disconnected', function () {
  console.log("Mongoose disconnected");
});

// KHAI BÁO CÁC ROUTES
// Các đường dẫn API theo chuẩn của thầy
app.use('/', require('./routes/index'));
app.use('/api/v1/users', require('./routes/users'));
app.use('/api/v1/products', require('./routes/products'));
app.use('/api/v1/categories', require('./routes/categories'));
app.use('/api/v1/roles', require('./routes/roles')); // <-- ĐÃ THÊM DÒNG NÀY

// Bắt lỗi 404
app.use(function (req, res, next) {
  next(createError(404));
});

// Xử lý lỗi (Error handler)
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;