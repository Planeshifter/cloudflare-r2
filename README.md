# Cloudflare R2 Storage Demo

A minimal Node.js application demonstrating Cloudflare R2 storage operations using the AWS SDK.

## Prerequisites

- Node.js 18 or higher
- A Cloudflare account with R2 enabled
- An R2 bucket created in your Cloudflare dashboard

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` with your Cloudflare R2 credentials:

```env
R2_ACCOUNT_ID=your_account_id
R2_ACCESS_KEY_ID=your_access_key_id
R2_SECRET_ACCESS_KEY=your_secret_access_key
R2_BUCKET_NAME=your_bucket_name
```

### 3. Get your R2 credentials

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigate to **R2** in the sidebar
3. Click **Manage R2 API Tokens**
4. Create a new API token with appropriate permissions
5. Copy the Access Key ID and Secret Access Key
6. Your Account ID is visible in the URL or R2 overview page

## Usage

Run the demo application:

```bash
npm start
```

The demo will:
1. List all buckets in your account
2. Upload a text file to R2
3. Upload a JSON file to R2
4. List objects in the bucket
5. Retrieve and display the uploaded files
6. Delete the demo files
7. Verify deletion

## API Operations Demonstrated

| Operation | AWS SDK Command | Description |
|-----------|-----------------|-------------|
| List Buckets | `ListBucketsCommand` | List all R2 buckets |
| Upload | `PutObjectCommand` | Upload an object to R2 |
| List Objects | `ListObjectsV2Command` | List objects in a bucket |
| Download | `GetObjectCommand` | Retrieve an object |
| Delete | `DeleteObjectCommand` | Delete an object |

## Project Structure

```
.
├── index.js          # Main application with R2 operations
├── package.json      # Project dependencies
├── .env.example      # Example environment configuration
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

## Learn More

- [Cloudflare R2 Documentation](https://developers.cloudflare.com/r2/)
- [R2 S3 API Compatibility](https://developers.cloudflare.com/r2/api/s3/)
- [AWS SDK for JavaScript v3](https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/)
