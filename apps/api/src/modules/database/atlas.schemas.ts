import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';

// TTL helper: automatically purges demo records to protect MongoDB Atlas Free M0 storage.
const SEVEN_DAYS_SECONDS = 60 * 60 * 24 * 7;

@Schema({ collection: 'rag_documents', timestamps: true })
export class RagDocumentEntity {
  @Prop({ required: true, unique: true })
  id!: string;

  @Prop({ required: true })
  title!: string;

  @Prop({ required: true, default: 'text' })
  sourceType!: 'markdown' | 'text' | 'url';

  @Prop({ required: true, default: 'vi' })
  language!: 'en' | 'vi';

  @Prop({ required: true, default: 0 })
  chunkCount!: number;

  @Prop({ type: [String], default: [] })
  tags!: string[];

  @Prop({ required: true })
  content!: string;

  @Prop({ required: true })
  preview!: string;

  @Prop({ type: Date, default: Date.now, expires: SEVEN_DAYS_SECONDS })
  expiresAt!: Date;
}
export const RagDocumentSchema: mongoose.Schema = SchemaFactory.createForClass(RagDocumentEntity);

@Schema({ collection: 'agent_runs', timestamps: true })
export class AgentRunEntity {
  @Prop({ required: true, unique: true })
  id!: string;

  @Prop({ required: true })
  goal!: string;

  @Prop({ required: true })
  locale!: 'en' | 'vi';

  @Prop({ required: true })
  provider!: string;

  @Prop({ required: true })
  status!: string;

  @Prop({ type: [Object], default: [] })
  steps!: Array<Record<string, unknown>>;

  @Prop({ required: true })
  finalSummary!: string;

  @Prop({ required: true })
  totalLatencyMs!: number;

  @Prop({ default: true })
  demoFallback!: boolean;

  @Prop({ type: Date, default: Date.now, expires: SEVEN_DAYS_SECONDS })
  expiresAt!: Date;
}
export const AgentRunSchema: mongoose.Schema = SchemaFactory.createForClass(AgentRunEntity);

@Schema({ collection: 'kanban_tasks', timestamps: true })
export class KanbanTaskEntity {
  @Prop({ required: true, unique: true })
  id!: string;

  @Prop({ required: true, index: true })
  boardId!: string;

  @Prop({ required: true })
  title!: string;

  @Prop({ default: '' })
  description!: string;

  @Prop({ required: true, default: 'backlog' })
  status!: string;

  @Prop({ required: true, default: 'medium' })
  priority!: string;

  @Prop({ default: 3 })
  estimatePoints!: number;

  @Prop({ default: 'ESGAntall' })
  assignee!: string;

  @Prop({ type: [String], default: [] })
  tags!: string[];

  @Prop({ default: 0 })
  order!: number;

  @Prop({ type: [Object], default: [] })
  subtasks!: Array<{ id: string; title: string; done: boolean }>;

  @Prop({ type: Date, default: Date.now, expires: SEVEN_DAYS_SECONDS })
  expiresAt!: Date;
}
export const KanbanTaskSchema: mongoose.Schema = SchemaFactory.createForClass(KanbanTaskEntity);

@Schema({ collection: 'contact_submissions', timestamps: true })
export class ContactSubmissionEntity {
  @Prop({ required: true, unique: true })
  id!: string;

  @Prop({ required: true })
  name!: string;

  @Prop({ required: true })
  email!: string;

  @Prop({ required: true })
  subject!: string;

  @Prop({ required: true })
  message!: string;

  @Prop({ default: 'vi' })
  locale!: string;
}
export const ContactSubmissionSchema: mongoose.Schema = SchemaFactory.createForClass(ContactSubmissionEntity);

@Schema({ collection: 'ai_telemetry', timestamps: true })
export class AiTelemetryEntity {
  @Prop({ required: true })
  provider!: string;

  @Prop({ required: true })
  endpoint!: string;

  @Prop({ required: true })
  latencyMs!: number;

  @Prop({ default: 0 })
  promptTokens!: number;

  @Prop({ default: 0 })
  completionTokens!: number;

  @Prop({ default: false })
  demoFallback!: boolean;

  @Prop({ type: Date, default: Date.now, expires: SEVEN_DAYS_SECONDS })
  expiresAt!: Date;
}
export const AiTelemetrySchema: mongoose.Schema = SchemaFactory.createForClass(AiTelemetryEntity);

// Safe model getter used by services when connected to MongoDB Atlas
export function getModel(
  name: string,
  schema: mongoose.Schema
): mongoose.Model<any> {
  return (mongoose.models[name] as mongoose.Model<any>) || mongoose.model(name, schema);
}
