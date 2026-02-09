import mongoose, { Schema, model, models, Document } from 'mongoose';

export interface ISubject extends Document {
  title: string;
  slug: string;
  topics: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const SubjectSchema = new Schema(
  {
    title: { type: String, required: true },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    topics: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Topic',
      },
    ],
  },
  { timestamps: true }
);

export const Subject =
  models.Subject || model<ISubject>('Subject', SubjectSchema);
