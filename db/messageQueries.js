const pool = require("./pool");

async function createMessage(newMessage){
    await pool.query("INSERT INTO messages(user_id,title,content) VALUES($1,$2,$3)",[newMessage.user_id,newMessage.title,newMessage.content]);
}

async function deleteMessage(id){
    const { rowCount } = await pool.query("DELETE FROM messages WHERE id =$1",[id]);
    return rowCount > 0;
}

async function getAllMessages(){
    const {rows} = await pool.query(
        "SELECT messages.*,users.first_name, users.last_name FROM messages JOIN users ON messages.user_id = users.id ORDER BY messages.created_at DESC"
    );
    return rows;
}   

module.exports ={
    createMessage,
    deleteMessage,
    getAllMessages
}