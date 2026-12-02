import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

/**
 * MongoDB 클라이언트를 반환해요. MONGODB_URI가 없으면 null을 반환해요.
 * 개발 모드의 핫 리로드나 서버리스 환경에서 연결이 계속 새로 생기지 않도록 재사용해요.
 */
export function getMongoClient(): Promise<MongoClient> | null {
  if (!uri) return null;
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect();
  }
  return globalForMongo._mongoClientPromise;
}

export const DB_NAME = process.env.MONGODB_DB ?? "linknamu";
