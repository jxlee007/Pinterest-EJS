var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
// setup session
const expressSession = require('express-session');
const MongoStore = require('connect-mongo').default || require('connect-mongo');
// flash setup
const flash = require('connect-flash');
// help in deletion
const methodOverride = require('method-override');


require('dotenv').config({ path: path.join(__dirname, '../.env') });
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const passport = require('passport');
const cors = require('cors');

var app = express();
app.set('trust proxy', 1);

const isProd = process.env.NODE_ENV === 'production';
const rawFrontendUrl = (process.env.FRONTEND_URL || "http://localhost:3001").replace(/\/+$/, "");
const frontendUrl = /^https?:\/\//i.test(rawFrontendUrl) ? rawFrontendUrl : `https://${rawFrontendUrl}`;

const allowedOriginPattern = /^https:\/\/.*\.vercel\.app$/;

// 1. Updated CORS (Match Frontend URL + Vercel preview deployments)
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || origin === frontendUrl || allowedOriginPattern.test(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// 2. Move Body Parsers to the TOP (before routes/passport)
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(flash()); // flash
// 3. Session Cookie (First-party via Next.js/Vercel rewrites proxy)
app.use(expressSession({
  resave: false,
  saveUninitialized: false,
  secret: process.env.SESSION_SECRET || "got shit done",
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/pinterest-clone"
  }),
  cookie: {
    sameSite: "lax",
    secure: isProd,
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));
//  setup passport
app.use(passport.initialize());
app.use(passport.session());
passport.serializeUser(usersRouter.serializeUser());
passport.deserializeUser(usersRouter.deserializeUser());

app.use(methodOverride('_method'));
app.use(logger('dev'));

app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
