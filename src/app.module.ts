import { Module } from "@nestjs/common";
import { MessagesController } from "./messages.controller.js";
import { WebhooksController } from "./webhooks.controller.js";

@Module({
  controllers: [MessagesController, WebhooksController],
})
export class AppModule {}
