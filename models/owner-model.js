const mongoose = require("mongoose");

const ownerSchema = mongoose.Schema({
  fullname: String,
  email: String,
  password: String,
  contact: Number,
  companyname:String,
  city:String,
  businessbio:String,
  Profilepic: {
    type: String,
    default:
      "https://imgs.search.brave.com/f2XTeI4mS84HmrIBnWQuJByWmi2O1JHfZc494R_hLps/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cG5nYWxsLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvNS9Vc2Vy/LVByb2ZpbGUtUE5H/LnBuZw",
  },
  Products: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
    },
  ],
});

module.exports = mongoose.model("owner", ownerSchema);
