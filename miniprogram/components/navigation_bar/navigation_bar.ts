// components/navigation_bar.ts
const app = getApp<IAppOption>()
export {}
Component({
    properties: {
        leftBar:{
            type: Boolean,
            value: true,
        },
        middleBar:{
            type: Boolean,
            value: true,
        },
        backgroundBar:{
            type: Boolean,
            value: true,
        },
    },
    data: {
        height: 0,
    },
    lifetimes: {
        attached: function() {
            this.setData({
                height: app.globalData.height
            })
        },
      },
    methods: {
        _navback() {
            wx.navigateBack()
        },
        _backhome() {
            wx.switchTab({
                url: '/pages/index/index',
            })
        }
    }
})
