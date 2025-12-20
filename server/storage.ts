import { type User, type InsertUser, type SocialPost, type InsertSocialPost, users, socialPosts } from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Social Posts methods
  getSocialPosts(trade: string, quarter: string, month: string): Promise<SocialPost[]>;
  createSocialPost(post: InsertSocialPost): Promise<SocialPost>;
  createManyPosts(posts: InsertSocialPost[]): Promise<SocialPost[]>;
  getAllPostsForQuarter(trade: string, quarter: string): Promise<SocialPost[]>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Social Posts methods
  async getSocialPosts(trade: string, quarter: string, month: string): Promise<SocialPost[]> {
    return db
      .select()
      .from(socialPosts)
      .where(
        and(
          eq(socialPosts.trade, trade),
          eq(socialPosts.quarter, quarter),
          eq(socialPosts.month, month)
        )
      )
      .orderBy(socialPosts.weekNumber);
  }

  async createSocialPost(post: InsertSocialPost): Promise<SocialPost> {
    const [created] = await db.insert(socialPosts).values(post).returning();
    return created;
  }

  async createManyPosts(posts: InsertSocialPost[]): Promise<SocialPost[]> {
    if (posts.length === 0) return [];
    return db.insert(socialPosts).values(posts).returning();
  }

  async getAllPostsForQuarter(trade: string, quarter: string): Promise<SocialPost[]> {
    return db
      .select()
      .from(socialPosts)
      .where(
        and(
          eq(socialPosts.trade, trade),
          eq(socialPosts.quarter, quarter)
        )
      )
      .orderBy(socialPosts.month, socialPosts.weekNumber);
  }
}

export const storage = new DatabaseStorage();
