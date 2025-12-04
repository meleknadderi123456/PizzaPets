const mongoose = require("mongoose");

const ReclamationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  comment: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports =
  mongoose.models.Reclamation ||
  mongoose.model("Reclamation", ReclamationSchema);
