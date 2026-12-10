import { Controller, Post } from "@nestjs/common";
import { Airbox } from "@airboxhq/api";

const client = new Airbox(process.env.AIRBOX_API_KEY);

@Controller()
export class MessagesController {
  @Post("send-text")
  async sendText() {
    const { data, error } = await client.messages.sendText({
      to: "+77011234567",
      body: "Hello! Your order #1042 is ready, and you can pick it up today until 8 pm.",
      channel: "whatsapp",
    }, { idempotencyKey: "order-1042" });

    if (error) {
      throw new Error(`${error.code}: ${error.message} (${error.requestId})`);
    }

    return data;
  }
}
