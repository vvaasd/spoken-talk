declare namespace NodeJS {
  interface ProcessEnv {
    NEXT_PUBLIC_DOMAIN_NAME: string;
    DATABASE_URL: string;
    JWT_SECRET: string;
    B2_REGION: string;
    B2_KEY_ID: string;
    B2_APPLICATION_KEY: string;
    B2_BUCKET_NAME: string;
    B2_ENDPOINT: string;
    ML_URL: string;
  }
}
