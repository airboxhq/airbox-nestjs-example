import { BadRequestException, Controller, HttpCode, Post, type RawBodyRequest, Req } from "@nestjs/common";
import { type MessageReceivedEvent, verifyWebhook, WebhookVerificationError } from "@airboxhq/api";
import type { Request } from "express";

@Controller()
export class WebhooksController {
  @Post("webhooks")
  @HttpCode(200)
  async receive(@Req() req: RawBodyRequest<Request>) {
    let event;

    try {
      event = await verifyWebhook(req.rawBody ?? "", req.headers);
    } catch (error) {
      throw error instanceof WebhookVerificationError ? new BadRequestException() : error;
    }

    if (event.type === "message.received") {
      const { data } = event as MessageReceivedEvent;
      console.log(data.from, data.text?.body);
    }
  }
}
