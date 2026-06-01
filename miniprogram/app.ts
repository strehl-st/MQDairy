// app.ts
App<IAppOption>({
  globalData: {
    height: 0, // 导航栏胶囊高度
    // erpUrl: 'https://m.i-align.com',
    erpUrl: 'https://m.demo.i-align.com',
    ifBindWX: false,
    ifBindCase: false,
    ifShowModal: true,
    caseInfo: {},
},
  onLaunch(options) {
      // 导航栏高度
      const menuButtonInfo = wx.getMenuButtonBoundingClientRect();
      this.globalData.height = menuButtonInfo.top

    // 先验证用户信息是否第一次进入-后端可以通过openid进行存储验证，查询数据库是否存在注册
    // token存储和验证，存在本地storage中，个人信息也可存入，每次重新进入校验完token后再存入globaldata或者重新获取
    const token = wx.getStorageSync('token');
    if (token) {
        // // token存在并向后端验证和刷新身份信息
        // wx.request({
        //     url: 'https://example.com/check-token',
        //     method: 'POST',
        //     header: {
            //       'Authorization': `Bearer ${token}`
            //     },
            //     success(res) {
                //       if (!res.data.valid) {
                    //         // token 无效，重新登录
                    //         wx.login({...});
        //       }
        //     }
        // });
    } else {
        // 登录获取token和身份信息存入
        wx.login({
            success: res => {
                console.log(res.code)
                wx.request({
                    url: this.globalData.erpUrl + '/ding_mini_backend/wx_mini/login',//请求的接口地址，必须基于https协议
                    method: 'POST', //请求的方式
                    data:{ //发送到服务器的数据
                        js_code: res.code,
                    },
                    success: (res) => {//请求成功之后的回调函数
                        console.log(res)
                    }
                })
            },
        })
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
        
        
        
        // 通过scene判断是否二维码进入并判断携带信息进行弹窗
        if(options.scene === 1047 || options.scene === 1048 || options.scene === 1049){
            const scene = decodeURIComponent(options.query.scene);
            // 绑定病例弹窗放在index页面，
            this.globalData.ifShowModal = true
        }
        // this.globalData.ifBindCase = true


    }
    
    
  },
})