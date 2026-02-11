import { ModuleMetadata } from '@nestjs/common';
import { Ipay } from '../interface';

export type WeChatPayOptions = Ipay;

export interface WeChatPayAsyncOptions extends Pick<ModuleMetadata, 'imports'> {
  useFactory: (...args: any[]) => Promise<WeChatPayOptions> | WeChatPayOptions;
  inject?: any[];
}
