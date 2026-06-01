/// <reference path="./types/index.d.ts" />

interface IAppOption {
  globalData: {
    userInfo?: WechatMiniprogram.UserInfo,
    height: number,
    erpUrl: string,
    ifBindWX: boolean,
    ifBindCase: boolean,
    caseInfo: object,
    ifShowModal: boolean,
  }
  userInfoReadyCallback?: WechatMiniprogram.GetUserInfoSuccessCallback,
}