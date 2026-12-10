const pool = require("./pool");


async function createUser(newUser){
        await pool.query("INSERT INTO users(first_name,last_name,email,password_hash) VALUES($1,$2,$3,$4)",[newUser.first_name, newUser.last_name, newUser.email,newUser.password_hash]);
};

async function getUserByEmail(email){
    const {rows} = await pool.query("SELECT * FROM users WHERE email = $1",[email]);
    return rows[0];
}

async function getUserById(id){
    const {rows} = await pool.query ("SELECT * FROM users WHERE id = $1",[id]);
    return rows[0];
}

async function updateMembership(id){
    await pool.query("UPDATE users SET is_member = TRUE WHERE id = $1",[id]);
}

async function updateAdminStatus(id){
    await pool.query("UPDATE users SET is_admin = TRUE WHERE id = $1 AND is_member = TRUE",[id]);
}

module.exports = {
    createUser,
    getUserByEmail,
    getUserById,
    updateMembership,
    updateAdminStatus
}