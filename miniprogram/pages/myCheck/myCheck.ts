Page({
    data: {
        checkPlan: true,
    },
    onLoad() {

    },
    toCheckIn() {
        wx.navigateTo({
            url: '/pages/checkIn/checkIn',
        })
    },
    toCheckRecord() {
        wx.navigateTo({
            url: '/pages/checkRecord/checkRecord',
        })
    }

})