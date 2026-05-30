const db = require('../database');
const bcrypt = require('bcrypt');

exports.showLogin = (req, res) => {
    if (req.session.user) {
        return res.redirect('/dashboard');
    }

    res.render('login', { error: null });
};

exports.login = (req, res) => {
    const { username, password } = req.body;

    const user = db.prepare(`
        SELECT users.*, roles.name as role
        FROM users
        JOIN roles ON users.role_id = roles.id
        WHERE username = ?
    `).get(username);

    if (!user) {
        return res.status(401).render('login', { error: 'Usuario no encontrado' });
    }

    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) {
        return res.status(401).render('login', { error: 'Contraseña incorrecta' });
    }

    req.session.user = {
        id: user.id,
        username: user.username,
        role: user.role
    };

    res.redirect('/dashboard');
};

exports.dashboard = (req, res) => {
    res.render('dashboard', { user: req.session.user });
};

exports.logout = (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.redirect('/dashboard');
        }
        res.redirect('/login');
    });
};