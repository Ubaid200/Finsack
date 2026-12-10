import { MongoClient } from 'mongodb'

const globalForMongo = globalThis

export async function getDatabase() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error('MONGODB_URI is not configured.')
  }

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri)
    globalForMongo._mongoClientPromise = client.connect()
  }

  const client = await globalForMongo._mongoClientPromise
  const dbName = process.env.MONGODB_DB || 'finsack'
  return client.db(dbName)
}
