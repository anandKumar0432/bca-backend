
import mongoose, {
  Schema,
  type InferSchemaType,
  type Model,
} from "mongoose";

const admissionEnquirySchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    mobileNumber: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    aadhaarNumber: {
      type: String,
      required: true,
    },
    courseInterestedIn: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

type AdmissionEnquiryDocument =
  InferSchemaType<typeof admissionEnquirySchema>;
const AdmissionEnquiry: Model<AdmissionEnquiryDocument> =
  (mongoose.models.AdmissionEnquiry as
    | Model<AdmissionEnquiryDocument>
    | undefined) ||
  mongoose.model<AdmissionEnquiryDocument>(
    "AdmissionEnquiry",
    admissionEnquirySchema
  );

export default AdmissionEnquiry;
