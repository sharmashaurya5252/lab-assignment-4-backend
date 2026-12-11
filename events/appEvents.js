const EventEmitter = require('events');

class AppEmitter extends EventEmitter {}

const appEvents = new AppEmitter();


appEvents.on('userRegistered', (user) => {
  console.log(`[event] userRegistered -> ${user.username} (${user.email})`);
});

appEvents.on('userLoggedIn', (user) => {
  console.log(`[event] userLoggedIn -> ${user.username}`);
});

appEvents.on('noteCreated', (note) => {
  console.log(`[event] noteCreated -> "${note.title}" (id: ${note._id})`);
});

appEvents.on('noteDeleted', (noteId) => {
  console.log(`[event] noteDeleted -> id: ${noteId}`);
});

appEvents.on('chatMessage', ({ room, username, message }) => {
  console.log(`[event] chatMessage -> in ${room} by ${username} (${message.length} chars)`);
});

module.exports = appEvents;
