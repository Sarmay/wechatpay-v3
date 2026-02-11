import { Module, DynamicModule, Provider } from '@nestjs/common';
import { WeChatPayService } from './wechatpay.service';
import { WeChatPayAsyncOptions, WeChatPayOptions } from './wechatpay.interface';

@Module({})
export class WeChatPayModule {
  static register(options: WeChatPayOptions): DynamicModule {
    const WeChatPayOptionsProvider: Provider = {
      provide: 'WECHATPAY_OPTIONS',
      useValue: options,
    };

    return {
      module: WeChatPayModule,
      providers: [WeChatPayOptionsProvider, WeChatPayService],
      exports: [WeChatPayService],
    };
  }

  static registerAsync(options: WeChatPayAsyncOptions): DynamicModule {
    const WeChatPayOptionsProvider: Provider = {
      provide: 'WECHATPAY_OPTIONS',
      useFactory: options.useFactory,
      inject: options.inject || [],
    };

    return {
      module: WeChatPayModule,
      imports: options.imports || [],
      providers: [WeChatPayOptionsProvider, WeChatPayService],
      exports: [WeChatPayService],
    };
  }
}

export { WeChatPayService };
