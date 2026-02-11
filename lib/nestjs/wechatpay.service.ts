import { Injectable, Inject, Optional } from '@nestjs/common';
import { Pay } from '../../index';
import { WeChatPayOptions } from './wechatpay.interface';

@Injectable()
export class WeChatPayService extends Pay {
  constructor(@Optional() @Inject('WECHATPAY_OPTIONS') options?: WeChatPayOptions) {
    if (!options) {
      throw new Error('WeChatPay options are required. Please provide them using WeChatPayModule.register() or WeChatPayModule.registerAsync()');
    }
    super(options);
  }
}
