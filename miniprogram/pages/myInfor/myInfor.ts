// pages/myInfor/myInfor.ts
const app = getApp<IAppOption>()
export { }
Page({
    data: {
        onBind: false,
        name: '',
        imgUrl: '',
        isAuth: false,
        photoLink: '',
        videoLink: '',
    },

    onLoad() {
        this.setData({
            onBind: app.globalData.ifBindCase
        });
        if (app.globalData.ifBindCase) {
            let info = wx.getStorageSync('mqCaseInfo')

        }
    },

    onReady() {

    },
    onShow() {
        if (!app.globalData.ifBindCase) {
            wx.showToast({
                title: '请联系医生完成病例绑定',
                icon: 'none',  // 默认是 success
                duration: 2000    // 持续时间 2 秒
            });
        }
    },
    toInformation() {
        if (!app.globalData.ifBindCase) {
            wx.showToast({
                title: '请联系医生完成病例绑定',
                icon: 'none',  // 默认是 success
                duration: 2000    // 持续时间 2 秒
            });
        } else {
            wx.navigateTo({
                url: '/pages/information/information',
            })
        }
    },
    //拍摄照片
    photoCapture() {
        let that = this
        wx.chooseMedia({
            count: 1,
            mediaType: ['image'],
            camera: 'back',
            success(res) {
                that.setData({
                    photoLink: res.tempFiles[0].tempFilePath,
                })
                console.log(res.tempFiles[0].tempFilePath)
                console.log('图片拍摄成功')
                wx.showLoading({
                    title: '正在上传图片',
                    mask: true
                })

                //图片上传
                wx.uploadFile({
                    url: 'http://localhost:5000/uploadImage',
                    filePath: res.tempFiles[0].tempFilePath,
                    name: 'photo',
                    formData: {
                        fileName: 'photoTest.png'
                    },
                    success(res) {
                        wx.showToast({
                            title: res.data,
                        })
                    }
                })
            },
            fail(res) {
                console.log('图片拍摄失败')
            }
        })
    },

    //拍摄视频
    videoCapture() {
        let that = this
        wx.chooseMedia({
            count: 1,
            mediaType: ['video'],
            maxDuration: 10,
            camera: 'back',
            success(res) {
                that.setData({
                    videoLink: res.tempFiles[0].thumbTempFilePath
                })
                console.log('视频拍摄成功')
                console.log(res.tempFiles[0].tempFilePath)
                console.log(res);
                
                wx.showLoading({
                    title: '正在上传视频',
                    mask: true
                })

                //视频上传
                wx.uploadFile({
                    url: 'http://localhost:5000/uploadVideo',
                    filePath: res.tempFiles[0].tempFilePath,
                    name: 'video',
                    formData: {
                        fileName: 'videoTest.mp4'
                    },
                    success(res) {
                        wx.showToast({
                            title: res.data,
                        })
                    }
                })
            },
            fail(res) {
                console.log('图片拍摄失败')
            }
        })
    }
})
