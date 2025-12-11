import {
  S3Client,
  ListBucketsCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { config } from "dotenv";

// Load environment variables
config();

// Validate required environment variables
const requiredEnvVars = [
  "R2_ACCOUNT_ID",
  "R2_ACCESS_KEY_ID",
  "R2_SECRET_ACCESS_KEY",
  "R2_BUCKET_NAME",
];

for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.error(`Error: Missing required environment variable: ${envVar}`);
    console.error("Please copy .env.example to .env and fill in your values.");
    process.exit(1);
  }
}

// Create S3 client configured for Cloudflare R2
const r2Client = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

const BUCKET_NAME = process.env.R2_BUCKET_NAME;

/**
 * List all buckets in your R2 account
 */
async function listBuckets() {
  console.log("\n📦 Listing buckets...");
  const response = await r2Client.send(new ListBucketsCommand({}));
  console.log(
    "Buckets:",
    response.Buckets?.map((b) => b.Name) || []
  );
  return response.Buckets;
}

/**
 * Upload an object to R2
 */
async function uploadObject(key, content, contentType = "text/plain") {
  console.log(`\n⬆️  Uploading object: ${key}`);
  await r2Client.send(
    new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      Body: content,
      ContentType: contentType,
    })
  );
  console.log(`Successfully uploaded: ${key}`);
}

/**
 * List objects in a bucket
 */
async function listObjects(prefix = "") {
  console.log(`\n📋 Listing objects in bucket: ${BUCKET_NAME}`);
  const response = await r2Client.send(
    new ListObjectsV2Command({
      Bucket: BUCKET_NAME,
      Prefix: prefix,
    })
  );
  const objects = response.Contents || [];
  console.log(`Found ${objects.length} object(s):`);
  for (const obj of objects) {
    console.log(`  - ${obj.Key} (${obj.Size} bytes)`);
  }
  return objects;
}

/**
 * Get an object from R2
 */
async function getObject(key) {
  console.log(`\n⬇️  Getting object: ${key}`);
  const response = await r2Client.send(
    new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    })
  );
  const content = await response.Body?.transformToString();
  console.log(`Content: ${content}`);
  return content;
}

/**
 * Delete an object from R2
 */
async function deleteObject(key) {
  console.log(`\n🗑️  Deleting object: ${key}`);
  await r2Client.send(
    new DeleteObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    })
  );
  console.log(`Successfully deleted: ${key}`);
}

/**
 * Main demo function
 */
async function main() {
  console.log("=".repeat(50));
  console.log("  Cloudflare R2 Storage Demo");
  console.log("=".repeat(50));

  try {
    // 1. List buckets
    await listBuckets();

    // 2. Upload a sample object
    const testKey = "demo/hello.txt";
    const testContent = `Hello from Cloudflare R2!\nTimestamp: ${new Date().toISOString()}`;
    await uploadObject(testKey, testContent);

    // 3. Upload a JSON object
    const jsonKey = "demo/data.json";
    const jsonContent = JSON.stringify(
      {
        message: "This is a JSON file stored in R2",
        timestamp: new Date().toISOString(),
        features: ["fast", "reliable", "cost-effective"],
      },
      null,
      2
    );
    await uploadObject(jsonKey, jsonContent, "application/json");

    // 4. List objects in the bucket
    await listObjects("demo/");

    // 5. Retrieve and display the text file
    await getObject(testKey);

    // 6. Retrieve and display the JSON file
    await getObject(jsonKey);

    // 7. Clean up - delete the demo objects
    console.log("\n🧹 Cleaning up demo objects...");
    await deleteObject(testKey);
    await deleteObject(jsonKey);

    // 8. Verify deletion
    await listObjects("demo/");

    console.log("\n" + "=".repeat(50));
    console.log("  Demo completed successfully!");
    console.log("=".repeat(50));
  } catch (error) {
    console.error("\n❌ Error:", error.message);
    if (error.Code) {
      console.error("Error Code:", error.Code);
    }
    process.exit(1);
  }
}

main();
