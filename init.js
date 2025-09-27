const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
  .then(() => {
    console.log("Database Sucessfully connected");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let allchats = [
  {
    from: "yuvi",
    to: "sravs",
    msg: "Hello sravs ela unnav",
    created_at: new Date("2025-09-20T10:30:00"),
  },
  {
    from: "sravs",
    to: "yuvi",
    msg: "Hi, nenu bagunnanu",
    created_at: new Date("2025-09-20T10:32:15"),
  },
  {
    from: "ravi",
    to: "kiran",
    msg: "Movie ki velthava?",
    created_at: new Date("2025-09-21T14:12:00"),
  },
  {
    from: "kiran",
    to: "ravi",
    msg: "Sure ra, eppudu?",
    created_at: new Date("2025-09-21T14:15:22"),
  },
  {
    from: "anu",
    to: "meena",
    msg: "Exam ela ayyindi?",
    created_at: new Date("2025-09-22T09:45:00"),
  },
  {
    from: "meena",
    to: "anu",
    msg: "Bagane ayyindi, neeku?",
    created_at: new Date("2025-09-22T09:46:10"),
  },
  {
    from: "raj",
    to: "teja",
    msg: "Cricket practice ki vacha?",
    created_at: new Date("2025-09-23T17:30:00"),
  },
  {
    from: "teja",
    to: "raj",
    msg: "Avunu ra, 6 ki vastanu",
    created_at: new Date("2025-09-23T17:32:45"),
  },
  {
    from: "arjun",
    to: "lavanya",
    msg: "Assignment complete chesava?",
    created_at: new Date("2025-09-24T20:10:00"),
  },
  {
    from: "lavanya",
    to: "arjun",
    msg: "Almost done, niku forward chestha",
    created_at: new Date("2025-09-24T20:12:05"),
  },
];

Chat.insertMany(allchats);
