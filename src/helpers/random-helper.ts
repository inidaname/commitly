import uuid from "short-uuid";
import crypto from "crypto";

export class RandomHelper {
  shortId;

  constructor() {
    this.shortId = uuid();
  }

  randomID() {
    return { uuid: this.shortId.generate(), content: this.shortId };
  }

  generateOTP() {
    const otp = crypto.randomInt(1000, 9999).toString();
    return otp;
  }

  decodeId(random: string) {
    return this.shortId.fromUUID(random);
  }
}
