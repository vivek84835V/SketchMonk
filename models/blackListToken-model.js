const mongoose = require("mongoose");

const BlackListTokenSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: true,
      unique: true,
    },
    CreatedAt: {
      type: Date,
      default: Date.now,
      expires: "24h",
    },
  },
  {
    timestamps: true,
  },
);

const tokenBlacklistModel = mongoose.model(
  "BlackListToken",
  BlackListTokenSchema,
);

module.exports = tokenBlacklistModel;
