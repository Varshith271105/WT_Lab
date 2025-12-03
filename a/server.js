const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors({ origin: "http://localhost:5500" }));

mongoose.connect("mongodb://localhost:27017/studentdb")
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

const Student = mongoose.model("Student", new mongoose.Schema({
  rollNo: { type: String, required: true, unique: true },
  name: String,
  course: String,
  branch: String
}));

app.get('/api/students', async (req, res) =>
  res.json(await Student.find())
);

app.post('/api/add', async (req, res) => {
  await Student.create(req.body);
  res.json({ message: "Added" });
});

app.post('/api/search', async (req, res) =>
  res.json(await Student.findOne({ rollNo: req.body.searchRoll }))
);

app.put('/api/update', async (req, res) => {
  await Student.findOneAndUpdate({ rollNo: req.body.rollNo }, req.body);
  res.json({ message: "Updated" });
});

app.delete('/api/delete', async (req, res) => {
  await Student.findOneAndDelete({ rollNo: req.body.rollNo });
  res.json({ message: "Deleted" });
});

app.listen(3000, () => console.log("Server running on 3000"));
    