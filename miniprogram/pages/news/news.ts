// pages/news.ts
const app = getApp<IAppOption>()
export {}
Page({
    data: {
    },
    onLoad() {
        wx.hideTabBarRedDot({
            index: 1,
        });
        // wx.showTabBarRedDot({
        //     index: 1,
        // });
    },
    onShow(){
        if(!app.globalData.ifBindCase){
            wx.showToast({
                title: '请联系医生完成病例绑定',
                icon: 'none',  // 默认是 success
                duration: 2000    // 持续时间 2 秒
            });
        }
    },
    showComment(data: any){
        if(data){
        }
    }
})