 const mongoose = require("mongoose");

const LogSchema = new mongoose.Schema({
  action: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 50
  },
  date: {
    type: Date,
    default: Date.now
  }
});

const TransactionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 100
    },

    amount: {
      type: Number,
      required: true,
      min: 1,
      max: 1000000
    },

    type: {
      type: String,
      enum: ["income", "expense"],
      required: true
    },

    category: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 50
    },

    description: {
      type: String,
      maxlength: 200
    },

    logs: [LogSchema], 

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Transaction", TransactionSchema);
