import mongoose from "mongoose";

const Schema = mongoose.Schema;

let CourseSchema = new Schema({
  courseName: String,
  teacher: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  students: [
    {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  ],
});

export let Course = mongoose.model("Course", CourseSchema);
