// index.ts
// 获取应用实例
const app = getApp<IAppOption>()

Page({
    data: {
        userInfo: {},
        hasUserInfo: false,   // 用户信息是否已获取
        canIUse: false,
        canIUseGetUserProfile: false,   // 是否使用getUserProfile接口
        // 如需尝试获取用户信息可改为false
        // canIUseOpenData: false,
        canIUseOpenData: wx.canIUse('open-data.type.userAvatarUrl') && wx.canIUse('open-data.type.userNickName'),

        ifStartWear: false,   // 是否开始整个牙套佩戴
        ifWear: false,   // 是否开始每日佩戴
        wearTime: {   //佩戴时间
            today: 0,
            all: 1230,
            average: 19.5,
        },
        questionList: [
            {title: "做隐形矫治一般需要多长时间?", content: "隐形矫治采用专业技术为每位患者定制一系列的隐形矫治器，患者每两周更换一副，每副矫治器都会设置不同参数********"},
            {title: "做隐形矫治一般需要多长时间?", content: "隐形矫治采用专业技术为每位患者定制一系列的隐形矫治器，患者每两周更换一副，每副矫治器都会设置不同参数********"},
        ],
        ifShowModal: false,
    },
    // 事件处理函数
    bindViewTap() {
        wx.navigateTo({
            url: '../logs/logs',
        })
    },
    onLoad() {
        this.setData({
            ifShowModal: app.globalData.ifShowModal
        })
        // if (wx.getUserProfile) {
        //     this.setData({
        //         canIUseGetUserProfile: true
        //     })
        // }
        console.log(this.data.canIUse);
        console.log(this.data.canIUseOpenData);
        // wx.showTabBarRedDot({
        //     index: 1,
        // });
        
    },
    onShow(){
       
    },
    getUserProfile() {
        wx.getUserProfile({
            desc: '展示用户信息',
            success: (res) => {
                console.log(res)
                this.setData({
                    userInfo: res.userInfo,
                    hasUserInfo: true
                })
            }
        })
    },
    /**
     * 牙套佩戴形态改变函数
     * 
     */
    wearChange() {
        if(this.data.ifStartWear == true){
            this.setData({
                ifWear: !this.data.ifWear,
            })
        }
    },
    toStats() {
        wx.navigateTo({
            url: '/pages/stats/stats',
        })
    },
    toMyCheck() {
        if(!app.globalData.ifBindCase){
            wx.showToast({
                title: '请联系医生完成病例绑定',
                icon: 'none',  // 默认是 success
                duration: 2000    // 持续时间 2 秒
            });
        } else {
            wx.navigateTo({
                url: '/pages/myCheck/myCheck',
            })
        }
    },
    toSchedule() {
        if(!app.globalData.ifBindCase){
            wx.showToast({
                title: '请联系医生完成病例绑定',
                icon: 'none',  // 默认是 success
                duration: 2000    // 持续时间 2 秒
            });
        } else {
            wx.navigateTo({
                url: '/pages/schedule/schedule',
            })
        }
    },
    // 绑定病例弹窗
    handleModalCancel() {
        this.setData({
            ifShowModal: false
        });
    },
    // 病例绑定确认
    handleModalConfirm() {
        let mqCaseInfo = [{name: '金二六'}, {sex: '男'}, {age: 27}, {hospital: '杭州市口腔医院城西分院'}, {case: ['拥挤', '前突']}]
        // 手机号授权内容，之后将病例信息和手机号传至后端进行绑定和存储

        let phone = '12377770000'
        // 存储病例信息
        wx.setStorageSync('mqCaseInfo', mqCaseInfo)
        wx.setStorageSync('mqCasePhone', phone)
        app.globalData.ifBindCase = true
        this.setData({
            ifShowModal: false
        });
        // 调用微信授权和绑定病例信息
        // 调用手机号授权，通过手机号绑定病例
        // 名称和头像使用默认，如果病例绑定有传头像和名称就使用那个
        // wx.getUserProfile({
        //     desc: '用于完善会员资料', // 必填，弹窗中会展示给用户看的，告知用户授权用途
        //     success: (res) => {
        //       const userInfo = res.userInfo;
        //       console.log('用户信息：', userInfo);
        //       // 你可以在这里将 userInfo 存储到本地或发送到服务器
        //     },
        //     fail: (err) => {
        //       console.error('用户拒绝授权', err);
        //     }
        //   });
    },
})
