// sockets/commentSocket.js
const Comment = require("../models/Comment");

module.exports = function commentSocket(io) {
  io.on("connection", (socket) => {
    console.log("⚡ A user connected:", socket.id);

    // Join a draft room
    socket.on("joinRoom", (draftId) => {
      if (!draftId) {
        console.error("❌ joinRoom called without draftId");
        return;
      }
      socket.join(draftId);
      console.log(`User ${socket.id} joined room ${draftId}`);
    });

    // New comment event
    socket.on("newComment", async ({ draftId, text, author }) => {
      if (!draftId) {
        console.error("❌ No draftId received in newComment event");
        return socket.emit("error", { message: "draftId is required" });
      }

      try {
        // Save to DB
        const comment = await Comment.create({ text, author, draft: draftId });

        // Broadcast to all clients in this draft room
        io.to(draftId).emit("commentAdded", comment);
        console.log(`💬 New comment added in draft ${draftId}: ${text}`);
      } catch (error) {
        console.error("Error saving comment:", error);
        socket.emit("error", { message: "Failed to save comment" });
      }
    });

    // Disconnect event
    socket.on("disconnect", () => {
      console.log("❌ User disconnected:", socket.id);
    });
  });
};
