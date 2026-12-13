import mongoose, { Schema, Document } from "mongoose";

export interface IEvent extends Document {
  eventCode: string;
  name: string;
  venue: string;
  category: "concert" | "conference" | "sports" | "theatre";
  dateTime: Date;
  ticketPrice: number;
  availableSeats: number;
}

const eventSchema = new Schema<IEvent>(
  {
    eventCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    venue: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: ["concert", "conference", "sports", "theatre"],
      required: true,
    },

    dateTime: {
      type: Date,
      required: true,
    },

    ticketPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    availableSeats: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IEvent>("Event", eventSchema);