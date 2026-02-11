```typescript
import WxPay from '@sarmay/wechatpay-v3';
import fs from 'fs';

const pay = new WxPay({
  appid: '直连商户申请的公众号或移动应用appid',
  mchid: '商户号',
  publicKey: fs.readFileSync('./apiclient_cert.pem'), // 公钥
  privateKey: fs.readFileSync('./apiclient_key.pem'), // 秘钥
  // signPublicKey: fs.readFileSync('./pub_key.pem'), // 验签公钥（可以在调用方法时传入）
});
```

## 签名验证
```typescript
const headers = req.headers; // 请求头信息
const params = {
  signPublicKey: fs.readFileSync('./pub_key.pem'), // 如果在构造中传入了 signPublicKey, 这里可以不传该值，否则需要传入该值
  body: req.body, // 请求体 body
  signature: headers['wechatpay-signature'],
  nonce: headers['wechatpay-nonce'],
  timestamp: headers['wechatpay-timestamp'],
};

const ret = await pay.verifySignByPublicKey(params);

console.log('验签结果(bool类型)：' + ret);

return ret;
```
