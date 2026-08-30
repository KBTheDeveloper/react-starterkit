import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import multer, { FileFilterCallback } from "multer";
import crypto from "crypto";
import path from "path";

const s3 = new S3Client({
  region: process.env.AWS_REGION!,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "application/pdf",
  "text/plain",
]);

// Generate unique S3 key
export const generateKey = (originalName: string, userId: number): string => {
  const ext = path.extname(originalName);
  const random = crypto.randomBytes(16).toString("hex");
  return `uploads/${userId}/${Date.now()}-${random}${ext}`;
};

// Build the public URL for a stored object
export const buildFileUrl = (key: string): string => {
  const bucket = process.env.S3_BUCKET_NAME!;
  const region = process.env.AWS_REGION!;
  return `https://${bucket}.s3.${region}.amazonaws.com/${key}`;
};

// Upload a multer file to S3 and return its key + public URL
export const uploadToS3 = async (
  file: Express.Multer.File,
  userId: number
): Promise<{ key: string; url: string }> => {
  const key = generateKey(file.originalname, userId);
  const command = new PutObjectCommand({
    Bucket: process.env.S3_BUCKET_NAME!,
    Key: key,
    Body: file.buffer,
    ContentType: file.mimetype,
  });
  await s3.send(command);
  return { key, url: buildFileUrl(key) };
};

// Delete file from S3
export const deleteFromS3 = async (
  bucket: string,
  key: string
): Promise<void> => {
  const command = new DeleteObjectCommand({ Bucket: bucket, Key: key });
  await s3.send(command);
};

// Multer config (memory storage)
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (_req, file, cb: FileFilterCallback) => {
    if (ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Unsupported file type"));
    }
  },
});
