import mongoose, {
  Schema,
  model,
  models,
  type InferSchemaType,
} from "mongoose";

const noteSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      maxlength: 320,
    },
  },
  {
    timestamps: true,
  },
);

export type NoteDocument = InferSchemaType<typeof noteSchema>;

const Note = models.Note || model("Note", noteSchema);

export default Note;
