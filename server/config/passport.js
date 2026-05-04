require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback'
}, (accessToken, refreshToken, profile, done) => {
    const allowedEmail = process.env.ADMIN_EMAIL;
    const userEmail = profile.emails[0].value;

    if (userEmail !== allowedEmail) {
        return done(null, false, { message: 'Access denied' });
    }
    return done(null, profile);
}));

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

module.exports = passport;